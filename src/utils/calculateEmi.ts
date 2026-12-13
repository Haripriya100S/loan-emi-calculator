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

}