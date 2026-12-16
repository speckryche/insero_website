'use server';

import { supabaseServer } from '@/lib/supabase-server';
import { WebsiteLead } from '@/lib/supabase';
import { sendLeadNotification, sendVisitorConfirmation } from '@/lib/email';
import { checkForSpam, logSpamSubmission } from '@/lib/spam';
import { newLeadRef } from '@/lib/lead-ref';
import { servicesWithSource } from '@/lib/lead-source';
import { SAVE_FAILED_MESSAGE } from '@/lib/form-messages';

export type ContactFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  services?: string[];
  /** Page source key. Only allowlisted keys (src/lib/lead-source.ts) are used; anything else is ignored. */
  source?: string;
  message?: string;
  /** Hidden honeypot field — should be empty for real users */
  _hp?: string;
  /** Milliseconds the visitor spent on the form, measured in the browser */
  _elapsed?: number;
  /** Old pages (cached from before the timer fix) send a render timestamp. Accepted, not used. */
  _t?: number;
};

export type SubmitResult = {
  success: boolean;
  error?: string;
  /**
   * Present only when a lead row was actually written. Absent on the
   * spam-blocked and Supabase-unconfigured paths, which both report success
   * without persisting anything. Conversion tracking keys off this field —
   * see src/lib/lead-ref.ts.
   */
  ref?: string;
};

export async function submitContactForm(input: ContactFormData): Promise<SubmitResult> {
  let ref: string | undefined;
  // Allowlisted page source becomes the first service tag; unknown or missing
  // sources leave the services exactly as the form sent them.
  const data: ContactFormData = { ...input, services: servicesWithSource(input.source, input.services) };

  try {
    // Spam detection
    const spamCheck = checkForSpam({
      honeypot: data._hp,
      formElapsedMs: data._elapsed,
      textFields: [
        data.firstName,
        data.lastName,
        data.company || '',
      ],
      email: data.email,
    });

    if (spamCheck.isSpam) {
      console.warn('Spam submission blocked:', spamCheck.reasons);
      await logSpamSubmission(supabaseServer, {
        form_source: 'contact',
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        company: data.company,
        reasons: spamCheck.reasons,
      });
      return { success: true };
    }

    // Insert into Supabase (if configured)
    if (supabaseServer) {
      const lead: WebsiteLead = {
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phone: data.phone || null,
        company: data.company || null,
        service: data.services?.join(', ') || null,
        message: data.message || null,
        status: 'new',
      };

      const { error: dbError } = await supabaseServer
        .from('website_leads')
        .insert([lead]);

      if (dbError) {
        console.error('Database error:', dbError);
        return {
          success: false,
          error: SAVE_FAILED_MESSAGE,
        };
      }

      // Only now is this a real lead.
      ref = newLeadRef();
    } else {
      console.warn('Supabase not configured - skipping database insert');
    }

    // Send email notification
    try {
      await sendLeadNotification(data);
    } catch (emailError) {
      // Log but don't fail the submission if email fails
      console.error('Email notification failed:', emailError);
    }

    // WEB 97: confirmation to the visitor, only when the lead was saved.
    // Never fails the form: an error is logged and success is still returned.
    if (ref) {
      try {
        await sendVisitorConfirmation({ firstName: data.firstName, email: data.email });
      } catch (confirmError) {
        console.error('Visitor confirmation email failed:', confirmError);
      }
    }

    return ref ? { success: true, ref } : { success: true };
  } catch (error) {
    console.error('Form submission error:', error);
    return {
      success: false,
      error: SAVE_FAILED_MESSAGE,
    };
  }
}
