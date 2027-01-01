// Exact number utilities & verbatim textbook datasets for Class 7 Maths Part 1 — Chapter 1

export function fmtIndian(n) {
  return Math.trunc(n).toLocaleString('en-IN');
}

export function fmtIntl(n) {
  return Math.trunc(n).toLocaleString('en-US');
}

export function roundNearest(n, place) {
  // Positive midpoint ties round upward (Math.floor(n/place + 0.5) * place)
  return Math.floor(n / place + 0.5) * place;
}

const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

function twoDigits(n) {
  if (n < 20) return ONES[n];
  return `${TENS[Math.floor(n / 10)]}${n % 10 ? ` ${ONES[n % 10]}` : ''}`;
}

export function indianWords(num) {
  let n = Math.trunc(num);
  if (n === 0) return 'zero';
  const parts = [];
  const crore = Math.floor(n / 10000000);
  n %= 10000000;
  const lakh = Math.floor(n / 100000);
  n %= 100000;
  const thousand = Math.floor(n / 1000);
  n %= 1000;
  const hundred = Math.floor(n / 100);
  n %= 100;
  if (crore) parts.push(`${twoDigits(crore)} crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} thousand`);
  if (hundred) parts.push(`${ONES[hundred]} hundred`);
  if (n) parts.push(twoDigits(n));
  return parts.join(' ');
}

// Digit at 1-indexed position in concatenated natural numbers 123456789101112...
export function digitAtPosition(pos) {
  let p = pos;
  let len = 1;
  let count = 9;
  let start = 1;
  while (p > len * count) {
    p -= len * count;
    len += 1;
    count *= 10;
    start *= 10;
  }
  const numIndex = Math.floor((p - 1) / len);
  const digitIndex = (p - 1) % len;
  const number = start + numIndex;
  return { pos, number, digit: String(number)[digitIndex], digitIndex: digitIndex + 1 };
}

// 7-segment stick counts matching p. 23 artwork
export const STICK_COUNTS = { 0: 6, 1: 2, 2: 5, 3: 5, 4: 4, 5: 5, 6: 6, 7: 3, 8: 7, 9: 6 };

export function countSticks(str) {
  return String(str).replace(/[^0-9]/g, '').split('').reduce((sum, ch) => sum + STICK_COUNTS[Number(ch)], 0);
}

// Verbatim pp. 12–13 historical 2001 & 2011 Indian city populations
export const CITY_POPS = [
  { rank: 1, city: 'Mumbai', p2011: 12442373, p2001: 11978450 },
  { rank: 2, city: 'New Delhi', p2011: 11007835, p2001: 9879172 },
  { rank: 3, city: 'Bengaluru', p2011: 8425970, p2001: 4301326 },
  { rank: 4, city: 'Hyderabad', p2011: 6809970, p2001: 3637483 },
  { rank: 5, city: 'Ahmedabad', p2011: 5570585, p2001: 3520085 },
  { rank: 6, city: 'Chennai', p2011: 4681087, p2001: 4343645 },
  { rank: 7, city: 'Kolkata', p2011: 4486679, p2001: 4572876 },
  { rank: 8, city: 'Surat', p2011: 4467797, p2001: 2433835 },
  { rank: 9, city: 'Vadodara', p2011: 3552371, p2001: 1690000 },
  { rank: 10, city: 'Pune', p2011: 3115431, p2001: 2538473 },
  { rank: 11, city: 'Jaipur', p2011: 3046163, p2001: 2322575 },
  { rank: 20, city: 'Patna', p2011: 1684222, p2001: 1366444 },
];
