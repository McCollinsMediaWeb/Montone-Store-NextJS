export const WA_DISPLAY = '058 552 8604';
export const WA_NUMBER = '971585528604';
export const PHONE_DISPLAY = '04 262 1391';
export const PHONE_TEL = '+97142621391';
export const EMAIL_ADDRESS = 'info@montone.ae';
export const CASE_SIZE = 6;

export function waLink(text: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function formatMoney(amount: number | string, currency = 'AED'): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (!Number.isFinite(num)) return `${currency} 0.00`;
  return `${currency} ${num.toFixed(2)}`;
}

export function shortTitle(name: string): string {
  return name.replace(/^(Montone|MilkLab|Mai Dubai|Rubicon)\s+/i, '');
}

export function casesWord(n: number): string {
  return n === 1 ? 'case' : 'cases';
}

export function packLabelFrom(sizeLabel: string, packNoun: string): string {
  const cleanNoun = packNoun && packNoun !== 'units' ? ` ${packNoun}` : '';
  const size =
    /^\d/.test(sizeLabel) && !sizeLabel.startsWith('1 bag')
      ? ` · ${sizeLabel.replace(/ (bottle|tub|carton|bag)$/i, '')}${cleanNoun}`
      : '';
  return `Sold by the case${size}`;
}

export function escHtml(s: unknown): string {
  return String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] ?? c));
}

export function clip(s: unknown, max = 500): string {
  return String(s ?? '').trim().slice(0, max);
}
