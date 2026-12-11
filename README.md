# Ledgerline Loan Schedule

Amortised loan repayment schedule engine used by Ledgerline Microfinance loan officers.

## Usage

```js
const { buildSchedule } = require('./src/schedule');

// ₦500,000 at 24% per year over 12 months
const rows = buildSchedule(500000, 24, 12);
```

Each row contains `month`, `payment`, `principal`, `interest` and `balance` in naira.

## Run the tests

Requires Node.js 22 or later.

```bash
npm test
```
