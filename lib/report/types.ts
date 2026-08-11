/**
 * Contract between the existing MoneyBoss calculator site and this report
 * service. The calculator already computes everything client-side — this
 * service only formats a `ReportData` payload into the summary email and
 * the full-detail PDF attachment. Nothing here recomputes or validates the
 * math; the calculator site is the source of truth for the numbers.
 */

export type Locale = "id" | "en";

export interface CostBreakdownItem {
  /** Amount in IDR (whole rupiah, not thousands/millions). */
  amountIDR: number;
  /** Share of the total annual loss, 0-100. */
  sharePct: number;
}

export interface ReportRecipient {
  name: string;
  email: string;
  /** Company / organization name, shown on the report cover and greeting. */
  company?: string;
}

export interface ReportInputs {
  headcount: number;
  /** Number of employees estimated to be under financial stress. */
  stressedCount: number;
  monthlySalaryIDR: number;
}

export interface ReportResults {
  annualLossIDR: number;
  /** e.g. 9.6 → "equal to 9.6 average annual salaries". */
  salaryEquivalent: number;
  /** e.g. 1.7 → "equal to 1.7 months of total payroll". */
  payrollMonthsEquivalent: number;
  breakdown: {
    productivity: CostBreakdownItem;
    absence: CostBreakdownItem;
    turnover: CostBreakdownItem;
  };
  /** The savings target the user selected, e.g. 10 | 20 | 30. */
  cutTargetPct: number;
  estimatedSavingsIDR: number;
}

export interface ReportMeta {
  /** ISO 8601 timestamp. Defaults to "now" if omitted. */
  generatedAt?: string;
  /** Optional identifier for support/reference (shown small on the PDF). */
  reportId?: string;
}

export interface ReportData {
  locale: Locale;
  recipient: ReportRecipient;
  inputs: ReportInputs;
  results: ReportResults;
  meta?: ReportMeta;
}
