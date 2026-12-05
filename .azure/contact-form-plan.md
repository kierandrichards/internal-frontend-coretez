# Contact Form Deployment Plan

Status: Ready for approval

## Intent
Add a managed Static Web Apps API at `POST /api/contact` that sends website enquiries through Microsoft 365 using Microsoft Graph.

## Selected configuration
- Source sender mailbox: `info@coretez.io`
- Destination mailbox: `info@coretez.io`
- Entra app registration: `Coretez Website Contact API`
- Authentication: X.509 certificate credential
- Graph permission: `Mail.Send` application permission
- Admin consent: Required

## Architecture
- Frontend: React contact form
- API: Node.js Azure Static Web Apps managed function under `/api/contact`
- Email provider: Microsoft Graph `sendMail`
- Authentication: Microsoft Entra client credentials with an X.509 certificate
- Secrets: PFX/base64 and tenant/client IDs stored as Azure Static Web Apps application settings

## Implementation
- Add a Node.js Azure Functions contact route
- Accept JSON with name, email, organisation, mode, focus, brief
- Validate required fields, email format, field lengths, and POST-only requests
- Send HTML/text email via Microsoft Graph `sendMail`
- Add loading, success, and error states to the contact form
- Never expose the certificate private key or tenant credentials in the browser or repository

## Azure setup
- Generate a certificate for the Entra app registration
- Create the app registration and service principal
- Add and grant `Mail.Send` application permission
- Upload the public certificate to the app registration
- Store the PFX/base64 private certificate, tenant ID, client ID, sender, and recipient in Static Web App settings

## Deployment
- Build frontend and managed API in GitHub Actions
- Configure managed API location
- Deploy through the existing `prod` branch workflow

## Validation
- Frontend build
- Entra permission and mailbox verification
- Local/API test if possible
- Live `POST /api/contact` test
- Confirm delivery to `info@coretez.io`
