export interface ReportCopy {
  common: {
    brand: string;
    productName: string;
  };
  email: {
    subject: (name: string) => string;
    preheader: string;
    greeting: (name: string) => string;
    intro: (company: string) => string;
    summaryEyebrow: string;
    annualLossLabel: string;
    salaryEquivalent: (n: string) => string;
    payrollEquivalent: (n: string) => string;
    topDriverLabel: string;
    savingsLabel: (cutPct: number) => string;
    ctaTitle: string;
    ctaBody: string;
    attachmentName: string;
    noticeTitle: string;
    noticeBody: string;
    closing: string;
    teamSignature: string;
    helpTitle: string;
    whatsappLabel: string;
    emailLabel: string;
    socialTitle: string;
    footerCopyright: (year: number) => string;
    footerLegal: string;
  };
  pdf: {
    title: string;
    coverSubtitle: string;
    preparedFor: string;
    noCompany: string;
    generatedOn: string;
    sectionOverview: string;
    headcountLabel: string;
    stressedLabel: string;
    avgSalaryLabel: string;
    sectionAnnualLoss: string;
    salaryEquivalentLabel: string;
    payrollEquivalentLabel: string;
    sectionBreakdown: string;
    breakdown: {
      productivity: { label: string; description: string };
      absence: { label: string; description: string };
      turnover: { label: string; description: string };
    };
    sectionSavings: string;
    savingsIntro: (cutPct: number) => string;
    savingsLabel: string;
    sectionMethodology: string;
    methodologyIntro: string;
    methodologyPoints: string[];
    disclaimer: string;
    footerContact: string;
    footerLegal: string;
  };
}

export const breakdownKeys = ["productivity", "absence", "turnover"] as const;
export type BreakdownKey = (typeof breakdownKeys)[number];
