// Chapter 2 exercises — Learning LWC
// Appendix E prints these; this file is the complete set.

// 1. Translate to JavaScript: String stage = 'Prospecting'; Decimal amount = 25000;
//    Use const, then log a template-literal sentence.
const stage = 'Prospecting';
const amount = 25000;
console.log(`This opportunity is in ${stage} for $${amount}.`);

// 2. Given const amounts = [5000, 1200, 24000, 900];
//    filter the amounts over 3000, then map each to a 10% larger value.
const amounts = [5000, 1200, 24000, 900];
const big = amounts.filter(a => a > 3000).map(a => a * 1.1);
// [5500, 26400]  (JS may show 26400.0000000004 — normal floating point)

// 3. Predict 1000 === '1000' versus 1000 == '1000', and explain the difference.
// 1000 === '1000' is false (number vs string).
// 1000 == '1000' is true because == converts types before comparing.
// Always use === / !== in LWC so a string Id never silently matches a number.
