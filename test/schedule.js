'use strict';

/**
 * Build a fixed-instalment (amortised) loan repayment schedule.
 * Money is calculated in kobo (whole numbers) to avoid floating-point drift,
 * then returned in naira with 2 decimal places.
 */
function buildSchedule(principalNaira, annualRatePercent, months) {
  if (!Number.isFinite(principalNaira) || principalNaira <= 0) {
    throw new RangeError('principal must be a positive number');
  }
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0 || annualRatePercent > 100) {
    throw new RangeError('annual rate must be between 0 and 100');
  }
  if (!Number.isInteger(months) || months < 1 || months > 360) {
    throw new RangeError('months must be a whole number from 1 to 360');
  }

  const principal = Math.round(principalNaira * 100);
  const monthlyRate = annualRatePercent / 100 / 12;
  const instalment = monthlyRate === 0
    ? Math.round(principal / months)
    : Math.round((principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months)));

  const rows = [];
  let balance = principal;
  for (let month = 1; month <= months; month++) {
    const interest = Math.round(balance * monthlyRate);
    const principalPart = instalment - interest;
    balance -= principalPart;
    rows.push({
      month,
      payment: (principalPart + interest) / 100,
      principal: principalPart / 100,
      interest: interest / 100,
      balance: balance / 100,
    });
  }
  return rows;
}

module.exports = { buildSchedule };
