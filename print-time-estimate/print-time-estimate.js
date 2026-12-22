// A bounded, single-pass decimal grammar avoids regex backtracking and
// limits exact BigInt arithmetic to practical input sizes.
function validRate(value) {
  if (typeof value !== 'string' || value.length === 0 || value.length > 128) return false;
  let i = 0;
  const digit = () => i < value.length && value.charCodeAt(i) >= 48 && value.charCodeAt(i) <= 57;
  let mantissaDigits = 0;
  while (digit()) { i++; mantissaDigits++; }
  if (value[i] === '.') {
    i++;
    while (digit()) { i++; mantissaDigits++; }
  }
  if (mantissaDigits === 0) return false;
  if (value[i] === 'e' || value[i] === 'E') {
    i++;
    if (value[i] === '+' || value[i] === '-') i++;
    const start = i;
    let exponent = 0;
    while (digit()) {
      exponent = exponent * 10 + value.charCodeAt(i) - 48;
      if (exponent > 512) return false;
      i++;
    }
    if (i === start) return false;
  }
  return i === value.length && Number.isFinite(Number(value)) && Number(value) > 0;
}

function decimalRatio(value) {
  const [significand, exponent = '0'] = value.toLowerCase().split('e');
  const [whole, decimals = ''] = significand.split('.');
  const scale = decimals.length - Number(exponent);
  const digits = BigInt(whole + decimals);
  return scale < 0 ? [digits * 10n ** BigInt(-scale), 1n] : [digits, 10n ** BigInt(scale)];
}

function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

export function estimateMinutes(pages, copies, rate) {
  if (!Number.isSafeInteger(pages) || pages < 1 || !Number.isSafeInteger(copies) || copies < 1 ||
      !validRate(rate)) return null;

  const [rateNumerator, rateDenominator] = decimalRatio(rate);
  const total = BigInt(pages) * BigInt(copies) * rateDenominator;
  const divisor = gcd(total, rateNumerator);
  const numerator = total / divisor;
  const denominator = rateNumerator / divisor;
  let remaining = denominator;
  for (const factor of [2n, 5n]) {
    while (remaining % factor === 0n) remaining /= factor;
  }
  if (remaining !== 1n) return `${numerator}/${denominator}`;

  let decimal = '';
  let remainder = numerator % denominator;
  while (remainder) {
    remainder *= 10n;
    decimal += remainder / denominator;
    remainder %= denominator;
  }
  return `${numerator / denominator}${decimal && `.${decimal}`}`;
}

export function mountPrintEstimate(form) {
  const result = form.querySelector('output');
  if (!result) return;
  const { pages, copies, rate } = form.elements;
  const initial = result.value;

  form.addEventListener('input', () => {
    rate.setCustomValidity('');
    result.value = initial;
  });
  form.addEventListener('invalid', () => { result.value = initial; }, true);
  form.addEventListener('reset', () => {
    rate.setCustomValidity('');
    result.value = initial;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const minutes = estimateMinutes(pages.valueAsNumber, copies.valueAsNumber, rate.value);
    if (minutes === null) {
      rate.setCustomValidity('Enter a positive press rate using no more than 128 characters.');
      rate.reportValidity();
      return;
    }
    result.value = `${minutes} ${minutes === '1' ? 'minute' : 'minutes'}`;
  });
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-print-estimate]').forEach(mountPrintEstimate);
}
