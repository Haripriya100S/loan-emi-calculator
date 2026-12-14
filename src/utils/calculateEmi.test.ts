import {describe, it, expect} from "vitest";
import { calculateEmi } from "./calculateEmi";


describe("calculateEmi", () => {
    it("calculates EMI for a standard loan", () => {
            const result = calculateEmi({
            principal: 1_000_000,
            annualRate: 10,
            tenureMonths: 60,
        });
        expect(result.emi).toBeCloseTo(21247.0, 0);
    })

    it("total payment equals EMI times months", () => {
        const result = calculateEmi({
            principal: 500_000,
            annualRate: 8,
            tenureMonths: 36,
        });
        expect(result.totalPayment).toBeCloseTo(result.emi * 36, 5);
    })

    it("total interest equals total payment minus principal", () => {
        const result = calculateEmi({
            principal: 500_000,
            annualRate: 8, 
            tenureMonths: 36,
        });
        expect(result.totalInterest).toBeCloseTo(result.totalPayment - 500_000, 5);
    })

    it("handles 0% interest without dividing by zero", () => {
        const result = calculateEmi({
            principal: 120_000,
            annualRate: 0,
            tenureMonths: 12,
        });
        expect(result.emi).toBe(10_000);
        expect(result.totalInterest).toBe(0);
    });
});