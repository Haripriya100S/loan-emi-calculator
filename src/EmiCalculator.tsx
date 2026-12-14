import { useState } from "react";
import { calculateEmi } from "./utils/calculateEmi";

interface FormErrors {
    amount?: string;
    rate?: string;
    tenure?: string;
}


const formatINR = (n: number): string => 
    n.toLocaleString("en-IN", { maximumFractionDigits: 0 });

function EmiCalculator(){
    const [amount, setAmount] = useState<string>("");
    const [rate, setRate] = useState<string>("");
    const [tenure, setTenure] = useState<string>("");

    const errors: FormErrors = {};

    if (amount !== "") {
        const a = Number(amount);
        if (!(a > 0)) errors.amount = "Enter an amount greater than 0";
        else if (a > 100_000_000) errors.amount = "Amount is too large (max 10 crore)";
    }

    if (rate !== "") {
        const r = Number(rate);
        if (Number.isNaN(r) || r < 0 || r > 50)
            errors.rate = "Rate must be between 0 and 50";
    }

    if (tenure !== "") {
        const t = Number(tenure);
        if (!Number.isInteger(t) || t < 1 || t > 40)
            errors.tenure = "Tenure must be a whole number from 1 to 40 years";
    }

    const allFilled = amount !== "" && rate !== "" && tenure !== "";
    const isValid = allFilled && Object.keys(errors).length === 0;

    const result = isValid ? calculateEmi({ principal: Number(amount), annualRate: Number(rate), tenureMonths: Number(tenure) * 12 }) : null;


    return (
        <form className="card">
            <h1>Loan EMI calculator</h1>

            <label htmlFor="amount">Loan amount</label>
            <input 
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />
            {errors.amount && <p className="error">{errors.amount}</p>}

            <label htmlFor="rate">Annual Interest Rate (%) </label>
            <input
                id="rate"
                type="number"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
            />
            {errors.rate && <p className="error">{errors.rate}</p>}

            <label htmlFor="tenure">Tenure (years)</label>
            <input
                id="tenure"
                type="number"
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
            />
            {errors.tenure && <p className="error">{errors.tenure}</p>}

            {result && (
                <div className="result">
                    <p>Monthly EMI: <strong>{formatINR(result.emi)}</strong></p>
                    <p>Total Interest: <strong>{formatINR(result.totalInterest)}</strong></p>
                    <p>Total Payment: <strong>{formatINR(result.totalPayment)}</strong></p>
                </div>
            )}
        </form>
    )
}

export default EmiCalculator;