import { Resend } from 'resend';
import { SIGNATURE_HTML, SIGNATURE_TEXT } from './email-signature';

// Only create client if API key is available
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

// WEB 96: Reply on a lead notification goes to the lead. Only a plain, valid
// address is used (one @, no spaces, commas or angle brackets, so it cannot
// add recipients); anything else leaves replyTo unset, as before.
function leadReplyTo(email?: string): { replyTo?: string } {
  const e = email?.trim();
  return e && e.length <= 254 && /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(e) ? { replyTo: e } : {};
}

// WEB 97d: every value a visitor typed is escaped before it goes into an
// email's HTML, so markup or links in a form field show as plain text.
const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
/** Escaped, with line breaks kept (escape first, then newlines become <br>). */
const escapeMultiline = (s: string) => escapeHtml(s).replace(/\r\n|\r|\n/g, '<br>');
/** Escaped email; a mailto link only when it is a plain, valid address. */
const emailHtml = (email: string) => {
  const safe = escapeHtml(email);
  return leadReplyTo(email).replyTo ? `<a href="mailto:${safe}">${safe}</a>` : safe;
};
const h = (v: unknown) => escapeHtml(String(v ?? ''));

type LeadNotificationData = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  services?: string[];
  message?: string;
};

export async function sendLeadNotification(data: LeadNotificationData) {
  const { firstName, lastName, email, phone, company, services, message } = data;
  const servicesDisplay = services?.join(', ') || 'Not specified';

  const emailContent = `
New Lead from Insero Website Contact Form

Contact Information:
- Name: ${firstName} ${lastName}
- Email: ${email}
- Phone: ${phone || 'Not provided'}
- Company: ${company || 'Not provided'}

Interest:
- Services: ${servicesDisplay}

Message:
${message || 'No message provided'}

---
This lead has been automatically added to the CRM.
  `.trim();

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <style>
    /* WEB 97c: left-aligned like a normal email, no background panels. */
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0; padding: 0; text-align: left; }
    .header { color: #0f2b46; padding: 0 0 12px; border-bottom: 1px solid #e5e7eb; }
    .content { padding: 16px 0; }
    .section { margin-bottom: 20px; }
    .label { font-weight: bold; color: #0f2b46; }
    .value { margin-top: 4px; }
    .footer { padding: 12px 0 0; border-top: 1px solid #e5e7eb; font-size: 12px; color: #6b7280; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 style="margin: 0; font-size: 20px;">New Website Lead</h1>
    </div>
    <div class="content">
      <div class="section">
        <div class="label">Contact Information</div>
        <div class="value">
          <strong>Name:</strong> ${h(firstName)} ${h(lastName)}<br>
          <strong>Email:</strong> ${emailHtml(email)}<br>
          <strong>Phone:</strong> ${phone ? h(phone) : 'Not provided'}<br>
          <strong>Company:</strong> ${company ? h(company) : 'Not provided'}
        </div>
      </div>
      <div class="section">
        <div class="label">Services Interested In</div>
        <div class="value">${h(servicesDisplay)}</div>
      </div>
      <div class="section">
        <div class="label">Message</div>
        <div class="value">${message ? escapeMultiline(message) : 'No message provided'}</div>
      </div>
    </div>
    <div class="footer">
      This lead has been automatically added to the CRM.
    </div>
  </div>
</body>
</html>
  `.trim();

  if (!resend) {
    console.warn('Resend not configured - skipping email notification');
    console.log('Lead data:', { firstName, lastName, email, phone, company, services, message });
    return null;
  }

  const { data: emailData, error } = await resend.emails.send({
    from: 'Insero Website <noreply@insero.cloud>',
    to: ['sales@insero.cloud'],
    subject: `New Lead: ${firstName} ${lastName}${company ? ` from ${company}` : ''}`,
    ...leadReplyTo(email),
    text: emailContent,
    html: htmlContent,
  });

  if (error) {
    console.error('Failed to send email notification:', error);
    throw error;
  }

  return emailData;
}

type EcentialLeadNotificationData = {
  fullName: string;
  centerName: string;
  email: string;
  phone: string;
  locationCount: string;
  staffCount: string;
  challenge?: string;
};

export async function sendEcentialLeadNotification(data: EcentialLeadNotificationData) {
  const { fullName, centerName, email, phone, locationCount, staffCount, challenge } = data;

  const emailContent = `
New Ecential Partner Lead

[PARTNER:ECENTIAL] - Lead from Ecential childcare newsletter partnership

Contact Information:
- Name: ${fullName}
- Center Name: ${centerName}
- Email: ${email}
- Phone: ${phone}

Center Details:
- Number of Locations: ${locationCount}
- Number of Staff: ${staffCount}

Biggest Phone Challenge:
${challenge || 'Not provided'}

---
Lead source: Ecential Partnership (childcare newsletter - 25k+ subscribers)
This lead has been automatically added to the CRM.
  `.trim();

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <style>
    /* WEB 97c: left-aligned like a normal email, no background panels. */
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0; padding: 0; text-align: left; }
    .header { color: #1E293B; padding: 0 0 12px; border-bottom: 1px solid #e5e7eb; }
    .content { padding: 16px 0; }
    .section { margin-bottom: 20px; }
    .label { font-weight: bold; color: #1E293B; }
    .value { margin-top: 4px; }
    .footer { padding: 12px 0 0; border-top: 1px solid #e5e7eb; font-size: 12px; color: #6b7280; }
    .badge { display: inline-block; background: #4A9FD9; color: white; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: bold; }
    .source-note { border: 1px solid #D1E9F7; border-radius: 6px; padding: 12px; margin-bottom: 20px; font-size: 13px; color: #1E293B; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 style="margin: 0; font-size: 20px;">New Ecential Partner Lead <span class="badge">PARTNER:ECENTIAL</span></h1>
    </div>
    <div class="content">
      <div class="source-note">
        This lead came from the <strong>Ecential partnership</strong> — childcare newsletter with 25k+ subscribers.
      </div>
      <div class="section">
        <div class="label">Contact Information</div>
        <div class="value">
          <strong>Name:</strong> ${h(fullName)}<br>
          <strong>Center Name:</strong> ${h(centerName)}<br>
          <strong>Email:</strong> ${emailHtml(email)}<br>
          <strong>Phone:</strong> ${h(phone)}
        </div>
      </div>
      <div class="section">
        <div class="label">Center Details</div>
        <div class="value">
          <strong>Locations:</strong> ${h(locationCount)}<br>
          <strong>Staff:</strong> ${h(staffCount)}
        </div>
      </div>
      <div class="section">
        <div class="label">Biggest Phone Challenge</div>
        <div class="value">${challenge ? escapeMultiline(challenge) : 'Not provided'}</div>
      </div>
    </div>
    <div class="footer">
      Lead source: Ecential Partnership | This lead has been automatically added to the CRM.
    </div>
  </div>
</body>
</html>
  `.trim();

  if (!resend) {
    console.warn('Resend not configured - skipping Ecential email notification');
    console.log('Ecential lead data:', data);
    return null;
  }

  const { data: emailData, error } = await resend.emails.send({
    from: 'Insero Website <noreply@insero.cloud>',
    to: ['sales@insero.cloud'],
    subject: `New Ecential Partner Lead: ${fullName} from ${centerName}`,
    ...leadReplyTo(email),
    text: emailContent,
    html: htmlContent,
  });

  if (error) {
    console.error('Failed to send Ecential email notification:', error);
    throw error;
  }

  return emailData;
}

// WEB 97: confirmation to the visitor after a lead saves. Callers send it after
// the sales@ notification and catch any error, so it never fails the form.

export async function sendVisitorConfirmation({ firstName, email }: { firstName: string; email: string }) {
  const to = leadReplyTo(email).replyTo;
  if (!to) return null; // no plain, valid address: nothing to send
  if (!resend) {
    console.warn('Resend not configured - skipping visitor confirmation');
    return null;
  }
  const first = firstName.trim();
  const body = "thanks for reaching out. We've got your message and will be in touch. If you'd like to talk sooner, just give me a call.";

  const { data: emailData, error } = await resend.emails.send({
    from: 'Speck Hansen <sales@insero.cloud>',
    replyTo: 'sales@insero.cloud',
    to,
    subject: 'We got your message — Insero',
    text: `Hi ${first}, ${body}\n\n${SIGNATURE_TEXT}`,
    html: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0; text-align: left; color: #1a2530;">
  <p>Hi ${escapeHtml(first)}, ${escapeHtml(body)}</p>
  <div style="margin-top: 24px;">${SIGNATURE_HTML}</div>
</div>`,
  });

  if (error) throw error;
  return emailData;
}
