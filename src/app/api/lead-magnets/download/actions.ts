'use server';

import { supabaseServer } from '@/lib/supabase-server';
import { Resend } from 'resend';
import { generateToken } from '@/lib/lead-magnets/token';
import { newLeadRef } from '@/lib/lead-ref';
import { SAVE_FAILED_MESSAGE } from '@/lib/lead-magnets/messages';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

/** Per-guide email copy: the title in "Thanks for downloading …", the subject and the button. */
type GuideMeta = { title: string; subject: string; button: string };

const FIELD_GUIDE_META: GuideMeta = {
  title: 'the POTS Replacement Field Guide',
  subject: 'Your POTS Replacement Field Guide',
  button: 'Download Your Field Guide',
};

const GUIDE_META: Record<string, GuideMeta> = {
  'pots-replacement-field-guide': FIELD_GUIDE_META,
  // NOT DEAD CODE. The front end never submits this retired slug, but a
  // browser running a cached client bundle from before the rename still posts
  // 'pots-replacement-playbook' here — and an unknown slug is rejected with
  // 'Unknown guide.' before a token is ever minted, so the visitor gets nothing.
  // Sharing FIELD_GUIDE_META keeps the alias identical to the canonical slug.
  // The matching alias in src/app/api/lead-magnets/[slug]/route.ts is what then
  // serves the file; both are needed, since the slug is part of the signed token.
  'pots-replacement-playbook': FIELD_GUIDE_META,
  'pots-line-inventory-checklist': {
    title: 'the POTS Line Inventory Checklist',
    subject: 'Your POTS Line Inventory Checklist',
    button: 'Download Your Checklist',
  },
};

export type LeadMagnetFormData = {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone?: string;
  guideSlug: string;
  sourceUrl?: string;
};

async function getEmailSignature(): Promise<string> {
  if (!supabaseServer) return '';
  try {
    const { data } = await supabaseServer
      .from('user_settings')
      .select('email_signature')
      .order('updated_at', { ascending: false })
      .limit(1)
      .single();
    return data?.email_signature || '';
  } catch {
    return '';
  }
}

export async function submitLeadMagnetDownload(data: LeadMagnetFormData): Promise<{
  success: boolean;
  downloadUrl?: string;
  error?: string;
  /**
   * The lead reference for the saved download row. Success is only returned
   * after that row is written, so it is always set on success. Conversion
   * tracking keys off this field. See src/lib/lead-ref.ts.
   */
  ref?: string;
  /** True only when Resend accepted the email, so the UI can say it was sent. */
  emailSent?: boolean;
}> {
  const { firstName, lastName, company, email, phone, guideSlug, sourceUrl } = data;
  const name = `${firstName} ${lastName}`.trim();

  const guide = GUIDE_META[guideSlug];
  if (!guide) return { success: false, error: "We couldn't find that guide. Email sales@insero.cloud and we'll send it." };

  // Basic validation
  if (!firstName || !lastName || !company || !email) {
    return { success: false, error: 'Please fill in all required fields.' };
  }
  if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
    return { success: false, error: 'Please enter a valid email address.' };
  }

  // Insert into Supabase. The visitor sees success only once this write is
  // confirmed; if it fails they get an error and can retry, rather than a
  // "Check your email!" for a lead that was never saved.
  let ref: string | undefined;
  try {
    if (!supabaseServer) throw new Error('Supabase not configured');
    // The error is returned rather than thrown, so it has to be checked
    // explicitly — otherwise a rejected insert reads as a successful one.
    const { error: dbError } = await supabaseServer.from('lead_magnet_downloads').insert({
      name,
      company,
      email,
      phone: phone || null,
      guide_slug: guideSlug,
      source_url: sourceUrl || null,
    });
    if (dbError) throw dbError;
    ref = newLeadRef();
  } catch (err) {
    console.error('Failed to insert lead magnet download:', err);
    return { success: false, error: SAVE_FAILED_MESSAGE };
  }

  // Generate download token
  const token = generateToken(email, guideSlug);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://insero.cloud';
  const downloadUrl = `${baseUrl}/api/lead-magnets/${guideSlug}?token=${token}&email=${encodeURIComponent(email)}`;

  // Fetch Speck's email signature from user_settings
  const signatureHtml = await getEmailSignature();

  // Send email. Resend reports most failures as a returned `error` rather than
  // a throw, so both are checked before telling the visitor it was sent.
  let emailSent = false;
  try {
    if (resend) {
      const { error: sendError } = await resend.emails.send({
        from: 'Insero Guides <guides@mail.insero.cloud>',
        replyTo: 'sales@insero.cloud',
        to: email,
        subject: guide.subject,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; color: #1a2530;">
            <p>Hi ${firstName},</p>
            <p>Thanks for downloading <strong>${guide.title}</strong>. Here's your link:</p>
            <p style="margin: 24px 0;">
              <a href="${downloadUrl}" style="display: inline-block; padding: 12px 24px; background-color: #008838; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 600;">${guide.button}</a>
            </p>
            <p>This link expires in 7 days. If you need it again, just reply to this email.</p>
            <hr style="border: none; border-top: 1px solid #e2e8ec; margin: 24px 0;" />
            <p>If you'd like help with your POTS replacement project — or just want a second opinion on what you're being quoted — reply to this email or call us at <strong>(844) 252-3185</strong>. It costs you nothing, because the carriers pay us.</p>
            ${signatureHtml ? `<div style="margin-top: 24px;">${signatureHtml}</div>` : '<p>— Speck Hansen<br/>Insero</p>'}
            <p style="font-size: 12px; color: #94a3b8; margin-top: 24px;">
              Insero, LLC · insero.cloud · (844) 252-3185<br/>
              You're receiving this because you requested a guide download. <a href="mailto:sales@insero.cloud?subject=Unsubscribe" style="color: #94a3b8;">Unsubscribe</a>
            </p>
          </div>
        `,
      });
      if (sendError) throw sendError;
      emailSent = true;
    }
  } catch (err) {
    console.error('Failed to send lead magnet email:', err);
  }

  return { success: true, downloadUrl, ref, emailSent };
}
