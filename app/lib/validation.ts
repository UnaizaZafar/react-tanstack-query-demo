/**
 * Validation utilities for form inputs
 */

/**
 * Email validation regex pattern
 * Matches standard email format: user@domain.com
 * 
 * Pattern breakdown:
 * - ^[^\s@]+ - One or more characters that are not whitespace or @ (local part)
 * - @ - Literal @ symbol
 * - [^\s@]+ - One or more characters that are not whitespace or @ (domain name)
 * - \. - Literal dot
 * - [^\s@]+ - One or more characters that are not whitespace or @ (TLD)
 * - $ - End of string
 */
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * More strict email validation regex
 * Validates common email patterns with better domain validation
 */
export const STRICT_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * RFC 5322 compliant email regex (most comprehensive)
 * Matches the official email specification
 */
export const RFC_5322_EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

/**
 * Validate email address
 * @param email - Email address to validate
 * @param strict - Use strict validation (default: false)
 * @returns true if email is valid, false otherwise
 */
export function isValidEmail(email: string, strict: boolean = false): boolean {
  if (!email || typeof email !== "string") return false;
  
  const trimmedEmail = email.trim();
  if (trimmedEmail.length === 0) return false;
  
  return strict ? STRICT_EMAIL_REGEX.test(trimmedEmail) : EMAIL_REGEX.test(trimmedEmail);
}

/**
 * Get email validation error message
 * @param email - Email address to validate
 * @returns Error message if invalid, null if valid
 */
export function getEmailError(email: string): string | null {
  if (!email || email.trim().length === 0) {
    return "Email is required";
  }
  
  if (!isValidEmail(email)) {
    return "Please enter a valid email address";
  }
  
  return null;
}

/**
 * Password validation regex
 * At least 8 characters, contains uppercase, lowercase, number, and special character
 */
export const STRONG_PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

/**
 * Basic password validation (minimum 6 characters)
 */
export const BASIC_PASSWORD_REGEX = /^.{6,}$/;

/**
 * Validate password strength
 * @param password - Password to validate
 * @param minLength - Minimum length (default: 6)
 * @returns true if password meets requirements
 */
export function isValidPassword(password: string, minLength: number = 6): boolean {
  if (!password || typeof password !== "string") return false;
  return password.length >= minLength;
}

/**
 * Get password validation error message
 * @param password - Password to validate
 * @param minLength - Minimum length (default: 6)
 * @returns Error message if invalid, null if valid
 */
export function getPasswordError(password: string, minLength: number = 6): string | null {
  if (!password || password.trim().length === 0) {
    return "Password is required";
  }
  
  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters long`;
  }
  
  return null;
}

