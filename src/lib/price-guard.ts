/**
 * Detects price text (SEO #10, CLAUDE.md: no prices anywhere).
 * Returns the first match, or null when the text is clean.
 */
const PRICE_PATTERNS: RegExp[] = [
  /\b(?:rs|lkr|usd|rupees?)\b\.?/i, // currency words, with or without digits
  /රු/, // Sinhala rupee sign
  /[$€£₨]\s*\d/, // symbol before an amount
  /\d[\d,.]*\s*\/[-=]/, // "3,500/-" or "3,500/=" Sri Lankan price style
];

export function findPriceText(text: string): string | null {
  for (const pattern of PRICE_PATTERNS) {
    const match = text.match(pattern);
    if (match) return match[0];
  }
  return null;
}
