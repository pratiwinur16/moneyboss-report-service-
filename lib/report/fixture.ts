import type { ReportData } from "./types";

/**
 * Sample payload matching the numbers in the calculator screenshot
 * (75 employees, ~50 under stress, Rp 8,000,000/mo). Used by the
 * preview page and for manually sanity-checking the templates —
 * this is exactly the shape the existing calculator site should send.
 */
export function buildFixtureReportData(locale: "id" | "en"): ReportData {
  return {
    locale,
    recipient: {
      name: "Karin",
      email: "pratiwinur.amini@gmail.com",
      company: "PT Contoh Sejahtera",
    },
    inputs: {
      headcount: 75,
      stressedCount: 50,
      monthlySalaryIDR: 8_000_000,
    },
    results: {
      annualLossIDR: 1_001_824_200,
      salaryEquivalent: 9.6,
      payrollMonthsEquivalent: 1.7,
      breakdown: {
        productivity: { amountIDR: 783_900_000, sharePct: 78 },
        absence: { amountIDR: 87_274_200, sharePct: 9 },
        turnover: { amountIDR: 130_650_000, sharePct: 13 },
      },
      cutTargetPct: 20,
      estimatedSavingsIDR: 200_364_840,
    },
    meta: {
      generatedAt: new Date().toISOString(),
      reportId: "MB-PREVIEW-0001",
    },
  };
}
