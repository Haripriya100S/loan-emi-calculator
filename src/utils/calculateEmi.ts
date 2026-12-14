export interface EmiInput {
    principal : number;
    annualRate : number;
    tenureMonths : number;
}

export interface EmiOutput {
    emi : number;
    totalPayment : number;
    totalInterest : number;
}

export function calculateEmi({ principal, annualRate, tenureMonths} : EmiInput): EmiOutput {
    const r = annualRate / 12 / 100;
    const n = tenureMonths;

    let emi : number;

    if (r === 0) {
        emi = principal / n;
    }
    else {
        const factor = Math.pow(1 + r, n);
        emi = (principal * r * factor) / (factor - 1);
    }

    const totalPayment = emi * n;
    const totalInterest = totalPayment - principal;

    return { emi, totalPayment, totalInterest };
}