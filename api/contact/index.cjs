const { ConfidentialClientApplication } = require('@azure/msal-node');
const forge = require('node-forge');

const TEXT_LIMITS = {
  name: 100,
  email: 254,
  organisation: 150,
  focus: 150,
  brief: 5000,
};

function json(status, body) {
  return {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
    body,
  };
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function validatePayload(payload) {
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

  if (!payload.name || !payload.email || !payload.brief) {
    return 'Name, email, and project brief are required.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    return 'Please provide a valid email address.';
  }

  if (!['review', 'inquiry'].includes(payload.mode)) {
    return 'Invalid enquiry type.';
  }

  return null;
}

function extractPrivateKey(pfxBase64, passphrase = '') {
  const pfxDer = forge.util.decode64(pfxBase64);
  const pfxAsn1 = forge.asn1.fromDer(pfxDer);
  const pfx = forge.pkcs12.pkcs12FromAsn1(pfxAsn1, false, passphrase);
  const keyBagType = forge.pki.oids.pkcs8ShroudedKeyBag;
  const keyBagTypeFallback = forge.pki.oids.keyBag;
  const shroudedBag = pfx.getBags({ bagType: keyBagType })[keyBagType] || [];
  const fallbackBag = pfx.getBags({ bagType: keyBagTypeFallback })[keyBagTypeFallback] || [];
  const keyBag = shroudedBag[0] || fallbackBag[0];

  if (!keyBag || !keyBag.key) {
    throw new Error('Certificate private key was not found in PFX.');
  }

  return forge.pki.privateKeyToPem(keyBag.key);
}

async function sendGraphMail(payload) {
  const tenantId = process.env.M365_TENANT_ID;
  const clientId = process.env.M365_CLIENT_ID;
  const thumbprint = process.env.M365_CERT_THUMBPRINT;
  const pfxBase64 = process.env.M365_CERT_PFX_BASE64;
  const sender = process.env.M365_SENDER || 'info@coretez.io';
  const recipient = process.env.M365_RECIPIENT || 'info@coretez.io';

  if (!tenantId || !clientId || !thumbprint || !pfxBase64) {
    throw new Error('Microsoft 365 email settings are not configured.');
  }

  const privateKey = extractPrivateKey(pfxBase64, process.env.M365_CERT_PFX_PASSPHRASE || '');
  const msalClient = new ConfidentialClientApplication({
    auth: {
      authority: `https://login.microsoftonline.com/${tenantId}`,
      clientId,
      clientCertificate: {
        thumbprintSha1: thumbprint.replace(/:/g, '').toUpperCase(),
        privateKey,
      },
    },
  });

  const auth = await msalClient.acquireTokenByClientCredential({
    scopes: ['https://graph.microsoft.com/.default'],
  });

  if (!auth?.accessToken) throw new Error('Unable to obtain Microsoft Graph access token.');

  const enquiryType = payload.mode === 'review' ? 'Free 1-Hour Cloud Review' : 'General Inquiry';
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeOrganisation = escapeHtml(payload.organisation || 'Not provided');
  const safeFocus = escapeHtml(payload.focus);
  const safeBrief = escapeHtml(payload.brief).replace(/\n/g, '<br>');

  const response = await fetch(`https://graph.microsoft.com/v1.0/users/${encodeURIComponent(sender)}/sendMail`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${auth.accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: {
        subject: `Website enquiry — ${enquiryType} — ${payload.name}`,
        body: {
          contentType: 'HTML',
          content: `
            <h2>New Coretez website enquiry</h2>
            <p><strong>Type:</strong> ${escapeHtml(enquiryType)}</p>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Organisation:</strong> ${safeOrganisation}</p>
            <p><strong>Area of focus:</strong> ${safeFocus}</p>
            <h3>Project brief / goals</h3>
            <p>${safeBrief}</p>
          `,
        },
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
}

module.exports = async function (context, req) {
  const payload = req.body;
  const validationError = validatePayload(payload);

  if (validationError) return json(400, { error: validationError });

  try {
    await sendGraphMail(payload);
    context.log('Coretez contact enquiry sent successfully');
    return json(200, { ok: true });
  } catch (error) {
    context.log.error(error);
    return json(500, { error: 'Unable to send your enquiry. Please try again later.' });
  }
};
