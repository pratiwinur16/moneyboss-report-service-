import type { ReportCopy } from "./dictionary";

export const en: ReportCopy = {
  common: {
    brand: "FINETIKS",
    productName: "MoneyBoss Financial Stress Calculator",
  },
  email: {
    subject: (name) => `${name}, your company's financial stress report is ready`,
    preheader: "A summary of your estimated annual loss from employee financial stress. Full detail is in the attachment.",
    greeting: (name) => `Hi ${name},`,
    intro: (company) =>
      `Thanks for taking the time to run the MoneyBoss by Finetiks Financial Stress Calculator for ${company}. We've put together a summary of your results below, so you can see the bigger picture before diving into the details.`,
    summaryEyebrow: "Estimated annual loss",
    annualLossLabel: "Estimated annual loss",
    salaryEquivalent: (n) => `Equal to ${n} average annual salaries`,
    payrollEquivalent: (n) => `Equal to ${n} months of total payroll`,
    topDriverLabel: "Biggest driver of the loss",
    savingsLabel: (cutPct) => `Potential savings (at a ${cutPct}% cut target)`,
    ctaTitle: "Your full report is attached",
    ctaBody:
      "We've put together the complete breakdown for you, including the cost split by category, our calculation methodology, and a few practical next steps leadership can take. It's all in the attached PDF, ready to share with your team whenever you need it.",
    attachmentName: "MoneyBoss-Financial-Stress-Report.pdf",
    noticeTitle: "Heads up:",
    noticeBody:
      "Keep your data safe! Information from FINETIKS is only ever sent from our official email address and official FINETIKS social accounts.",
    closing: "Thanks,",
    teamSignature: "The FINETIKS Team",
    helpTitle: "Need more help? Reach us at:",
    whatsappLabel: "+6285179912745 (WhatsApp Only)",
    emailLabel: "support@finetiks.com",
    socialTitle: "Follow our social media:",
    footerCopyright: (year) => `Copyright © ${year}. All rights reserved`,
    footerLegal:
      "PT FINETIKS Inovasi Indonesia is registered with and supervised by OJK and BANK INDONESIA, in partnership with Bank VICTORIA",
  },
  pdf: {
    title: "Financial Stress Report",
    coverSubtitle: "Estimated cost of employee financial stress to your company",
    preparedFor: "Prepared for",
    noCompany: "Your team",
    generatedOn: "Generated on",
    sectionOverview: "Team Overview",
    headcountLabel: "Number of employees",
    stressedLabel: "Estimated employees under financial stress",
    avgSalaryLabel: "Average monthly salary",
    sectionAnnualLoss: "Estimated Annual Loss",
    salaryEquivalentLabel: "Equal to annual salaries",
    payrollEquivalentLabel: "Equal to months of payroll",
    sectionBreakdown: "Where This Cost Comes From",
    breakdown: {
      productivity: {
        label: "Lost productivity",
        description:
          "Financially stressed employees find it harder to focus, losing a share of paid working time to distraction over personal finances.",
      },
      absence: {
        label: "Extra absence",
        description:
          "Employees experiencing financial stress tend to take more unplanned absence days than their peers.",
      },
      turnover: {
        label: "Turnover cost",
        description:
          "Financial stress raises the risk of an employee resigning, and every replacement carries recruiting and onboarding cost.",
      },
    },
    sectionSavings: "Savings Opportunity",
    savingsIntro: (cutPct) =>
      `If the company can cut this cost by ${cutPct}%, here's the estimated annual savings.`,
    savingsLabel: "Estimated yearly savings",
    sectionMethodology: "Methodology & Assumptions",
    methodologyIntro:
      "The figures in this report are estimates based on workplace financial-wellness research, calculated from the inputs you provided in the calculator. Treat them as a starting point for a leadership conversation, not a final accounting figure.",
    methodologyPoints: [
      "About 2 in 3 employees are assumed to experience financial stress, based on published workplace financial-wellness surveys.",
      "Lost productivity is estimated from the share of paid working time stressed employees lose to financial distraction.",
      "Extra absence is estimated from additional unplanned absence days per year, costed at the employee's daily wage.",
      "Turnover cost is estimated from the elevated resignation risk attributable to financial stress, costed as a percentage of annual salary per replacement.",
    ],
    disclaimer:
      "This report is an estimate for educational and internal-planning purposes, not financial, actuarial, or accounting advice.",
    footerContact: "Questions about this report? Contact support@finetiks.com",
    footerLegal:
      "PT FINETIKS Inovasi Indonesia is registered with and supervised by OJK and BANK INDONESIA, in partnership with Bank VICTORIA.",
  },
};
