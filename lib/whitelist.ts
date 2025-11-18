/**
 * Whitelist utility functions
 * Manages email-based access control
 */

/**
 * Get whitelisted emails from environment variable
 */
export function getWhitelistedEmails(): string[] {
  const whitelist = process.env.WHITELIST_EMAILS || '';
  return whitelist
    .split(',')
    .map(email => email.trim().toLowerCase())
    .filter(email => email.length > 0);
}

/**
 * Check if an email is whitelisted
 */
export function isEmailWhitelisted(email: string | null | undefined): boolean {
  if (!email) return false;
  
  const whitelistedEmails = getWhitelistedEmails();
  const normalizedEmail = email.trim().toLowerCase();
  
  return whitelistedEmails.includes(normalizedEmail);
}

/**
 * Check if whitelist is enabled (has at least one email)
 */
export function isWhitelistEnabled(): boolean {
  return getWhitelistedEmails().length > 0;
}

