# Loan EMI calculator

A small loan EMI calculator built with React and Typescript (Vite). Enter a loan amount, annual interest rate and tenure, and it shows the monthly EMI, total Interest and total payment.

**Live demo:** https://loan-emi-calculator-vercel.vercel.app/

## Run locally

```
npm install 
npm run dev
```

## Run the unit tests:

```
npm test
```

## Formula

EMI uses the reducing-balance method with monthly compounding:

```
r = annualRate/ 12 / 100
EMI = p * r * (1 + r)^n / ((1 + r)^n - 1)
```

- 'P'= loan amount, 'n' = tenure in months
- Total payment = EMI * n
- Total Interest = Total payment - P
- If the rate is 0%, EMI = P / n 

## Input validation

| Field | Rule |
|---| --- |
| Loan amount | Must be greater than 0 (max 10 crore) | 
| Interest rate | Between 0 and 50 (%) | 
| Tenure | Whole number of years, from 1 to 40 | 

Errors appear under each field, and the result shows only when all three inputs are valid.

## Project Structure

```
src/
  utils/calculateEmi.ts       EMI formula (pure function)
  utils/calculateEmi.test.ts  Unit tests (Vitest)
  EmiCalculator.tsx           Form and result UI
```

## Assumptions

- Interest is compounded monthly on the reducing balance
- Tenure is entered in years and converted to months
- Amounts are shown in Indian format (10, 00, 000)
- Results are rounded to whole rupees for display only.


## what I would improve with more time

- Amortization table (month-by-month principal and interest)
- Toggle for tenure in years or months
- Component tests with React Testing Library
