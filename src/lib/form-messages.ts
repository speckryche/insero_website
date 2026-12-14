import { company } from '@/config/company';

/**
 * The one message for any form that fails to send or save (WEB 60c). Says
 * it's our fault and gives two other ways to reach us.
 */
export const SAVE_FAILED_MESSAGE = `Something went wrong on our end. Please try again, or email ${company.email} or call ${company.phoneFormatted}.`;
