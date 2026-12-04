const { app } = require('@azure/functions');
const { ConfidentialClientApplication } = require('@azure/msal-node');
const forge = require('node-forge');

const TEXT_LIMITS = { name: 100, email: 254, organisation: 150, focus: 150, brief: 5000 };

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

function validate(payload) {
  if (!payload || typeof payload !== 'object') return 'Invalid request body.';
  for (const [field, limit] of Object.entries(TEXT_LIMITS)) {
    if (typeof payload[field] !== 'string') {
      if (field === 'organisation') payload[field] = '';
      else return `Missing ${field}.`;
    }
    if (payload[field].length > limit) return `${field} is too long.`;
  }
  payload.name = payload.name.trim();
  payload.email = payload.email.trim();
  payload.organisation = payload.organisation.trim();
  payload.focus = payload.focus.trim();
  payload.brief = payload.brief.trim();
  if (!payload.name || !payload.email || !payload.brief) return 'Name, email, and project brief are required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) return 'Please provide a valid email address.';
  if (!['review', 'inquiry'].includes(payload.mode)) return 'Invalid enquiry type.';
  return null;
}

function extractPrivateKey(pfxBase64, passphrase = '') {
  const pfxDer = forge.util.decode64(pfxBase64);
  const pfx = forge.pkcs12.pkcs12FromAsn1(forge.asn1.fromDer(pfxDer), false, passphrase);
  const shrouded = pfx.getBags({ bagType: forge.pki.oids.pkcs8ShroudedKeyBag })[forge.pki.oids.pkcs8ShroudedKeyBag] || [];
  const fallback = pfx.getBags({ bagType: forge.pki.oids.keyBag })[forge.pki.oids.keyBag] || [];
  const bag = shrouded[0] || fallback[0];
  if (!bag?.key) throw new Error('Certificate private key was not found in PFX.');
  return forge.pki.privateKeyToPem(bag.key);
}

app.http('contact', {
  methods: ['POST'],
  authLevel: 'anonymous',
  route: 'contact',
  handler: async (request, context) => {
    let payload;
    try { payload = await request.json(); } catch { return { status: 400, jsonBody: { error: 'Invalid request body.' } }; }

    const error = validate(payload);
    if (error) return { status: 400, jsonBody: { error } };

    try {
      const tenantId = process.env.M365_TENANT_ID;
      const clientId = process.env.M365_CLIENT_ID;
      const thumbprint = process.env.M365_CERT_THUMBPRINT;
      const pfxBase64 = process.env.M365_CERT_PFX_BASE64;
      const sender = process.env.M365_SENDER || 'enquiries@coretez.io';
      const recipient = process.env.M365_RECIPIENT || 'enquiries@coretez.io';

      if (!tenantId || !clientId || !thumbprint || !pfxBase64) throw new Error('Microsoft 365 settings are not configured.');

      const msalClient = new ConfidentialClientApplication({
        auth: {
          authority: `https://login.microsoftonline.com/${tenantId}`,
          clientId,
          clientCertificate: {
            thumbprintSha1: thumbprint.replace(/:/g, '').toUpperCase(),
            privateKey: extractPrivateKey(pfxBase64, process.env.M365_CERT_PFX_PASSPHRASE || ''),
          },
        },
      });

      const auth = await msalClient.acquireTokenByClientCredential({ scopes: ['https://graph.microsoft.com/.default'] });
      if (!auth?.accessToken) throw new Error('Unable to obtain Microsoft Graph access token.');

      const enquiryType = payload.mode === 'review' ? 'Free 1-Hour Cloud Review' : 'General Inquiry';
      const htmlBrief = escapeHtml(payload.brief).replace(/\n/g, '<br>');

      const response = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(sender)}/sendMail`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${auth.accessToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: {
            subject: `Website enquiry — ${enquiryType} — ${payload.name}`,
            body: { contentType: 'HTML', content: `<h2>New Coretez website enquiry</h2><p><strong>Type:</strong> ${escapeHtml(enquiryType)}</p><p><strong>Name:</strong> ${escapeHtml(payload.name)}</p><p><strong>Email:</strong> ${escapeHtml(payload.email)}</p><p><strong>Organisation:</strong> ${escapeHtml(payload.organisation || 'Not provided')}</p><p><strong>Area of focus:</strong> ${escapeHtml(payload.focus)}</p><h3>Project brief / goals</h3><p>${htmlBrief}</p>` },
            from: { emailAddress: { address: sender } },
            replyTo: [{ emailAddress: { address: payload.email, name: payload.name } }],
            toRecipients: [{ emailAddress: { address: recipient } }],
          },
          saveToSentItems: true,
        }),
      });

      if (!response.ok) {
        const details = await response.text();
        throw new Error(`Microsoft Graph sendMail failed (${response.status}): ${details}`);
      }

      context.log('Coretez contact enquiry sent successfully');
      return { status: 200, jsonBody: { ok: true } };
    } catch (error) {
      context.log.error(error);
      return { status: 500, jsonBody: { error: 'Unable to send your enquiry. Please try again later.' } };
    }
  },
});
