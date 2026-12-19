const CARD_LIKE_REGEX = /\b(?:\d{4}[-\s]?){3}\d{1,4}\b|\b\d{13,19}\b/g;
const OTP_PIN_REGEX = /\b(otp|pin|cvv|passcode|code)\s*[:#-]?\s*\d{3,8}\b/gi;
const LONG_DIGITS_REGEX = /\b\d{6,}\b/g;

/**
 * Masks sensitive-looking patterns (card numbers, OTP/PIN codes, long digit runs)
 * so real credentials or personal numbers are never stored or displayed.
 */
export function maskSensitiveInput(value) {
  if (typeof value !== 'string' || value.length === 0) {
    return { masked: value || '', didMask: false };
  }

  let masked = value;
  let didMask = false;

  if (CARD_LIKE_REGEX.test(masked)) {
    didMask = true;
    masked = masked.replace(CARD_LIKE_REGEX, '[MASKED-CARD]');
  }
  CARD_LIKE_REGEX.lastIndex = 0;

  if (OTP_PIN_REGEX.test(masked)) {
    didMask = true;
    masked = masked.replace(OTP_PIN_REGEX, '$1 [MASKED-CODE]');
  }
  OTP_PIN_REGEX.lastIndex = 0;

  if (LONG_DIGITS_REGEX.test(masked)) {
    didMask = true;
    masked = masked.replace(LONG_DIGITS_REGEX, '[MASKED-DIGITS]');
  }
  LONG_DIGITS_REGEX.lastIndex = 0;

  return { masked, didMask };
}
