# MoneyBoss report templates

Bilingual (Indonesian default / English) email + PDF templates for the
MoneyBoss Financial Stress Calculator's "Download My Financial Stress
Report" flow. This repo does **not** contain the calculator — that already
lives on the existing site. It only contains:

- The full-detail PDF report (`lib/pdf`)
- The short summary email that gets the PDF attached (`lib/email`)
- The bilingual copy for both (`lib/i18n`)
- A local `/preview` page so you can eyeball both with sample data

Wire these into whatever sends the email today (the calculator site's own
backend, a serverless function, etc.) using the snippet at the bottom.

## The data contract

Everything is driven by one shape, `ReportData` (`lib/report/types.ts`).
The calculator already computes every number — this service just formats
whatever it's given, it does not recompute anything:

```ts
interface ReportData {
  locale: "id" | "en";
  recipient: { name: string; email: string; company?: string };
  inputs: { headcount: number; stressedCount: number; monthlySalaryIDR: number };
  results: {
    annualLossIDR: number;
    salaryEquivalent: number; // e.g. 9.6 -> "9.6 average annual salaries"
    payrollMonthsEquivalent: number; // e.g. 1.7 -> "1.7 months of payroll"
    breakdown: {
      productivity: { amountIDR: number; sharePct: number };
      absence: { amountIDR: number; sharePct: number };
      turnover: { amountIDR: number; sharePct: number };
    };
    cutTargetPct: number; // the savings target the user picked, e.g. 20
    estimatedSavingsIDR: number;
  };
  meta?: { generatedAt?: string; reportId?: string };
}
```

See `lib/report/fixture.ts` for a filled-in example (the same numbers as
the calculator screenshot).

## Rendering the templates

```ts
import { renderReportEmail } from "@/lib/email/renderReportEmail";
import { renderReportPdf } from "@/lib/pdf/renderReportPdf";

const { subject, html, text } = renderReportEmail(reportData); // email body
const pdfBuffer = await renderReportPdf(reportData); // attachment
```

- `renderReportEmail` is synchronous and returns `{ subject, html, text }` —
  a plain HTML string (table-based, inline-styled, tested in Gmail/Chrome)
  plus a plain-text fallback. All user-supplied strings (`name`, `company`)
  are HTML-escaped before interpolation.
- `renderReportPdf` is async and returns a `Buffer` — pass it straight to
  Resend (or any mailer) as an attachment.

## Sending with Resend

Not wired up in this repo on purpose — paste this into wherever the
calculator's download button currently posts its data:

```ts
import { Resend } from "resend";
import { renderReportEmail } from "@/lib/email/renderReportEmail";
import { renderReportPdf } from "@/lib/pdf/renderReportPdf";

const resend = new Resend(process.env.RESEND_API_KEY);

async function sendReport(data: ReportData) {
  const { subject, html, text } = renderReportEmail(data);
  const pdf = await renderReportPdf(data);

  await resend.emails.send({
    from: "MoneyBoss by Finetiks <reports@finetiks.com>", // use a verified sending domain
    to: data.recipient.email,
    subject,
    html,
    text,
    attachments: [
      {
        filename:
          data.locale === "id"
            ? "Laporan-Financial-Stress-MoneyBoss.pdf"
            : "MoneyBoss-Financial-Stress-Report.pdf",
        content: pdf,
      },
    ],
  });
}
```

## Brand assets

Email clients can't load local files — images must be hosted at public
URLs. Two are referenced in the email template (`lib/email/assets.ts`):

- `EMAIL_LOGO_URL` — the FINETIKS wordmark/logo
- `EMAIL_MASCOT_URL` — the mascot illustration used in the transactional
  email example

Both currently point at placeholder `assets.finetiks.com` URLs and degrade
gracefully (no broken-image box) if unreachable. Set the real hosted URLs
via env vars before going live:

```
EMAIL_LOGO_URL=https://your-cdn/finetiks-logo.png
EMAIL_MASCOT_URL=https://your-cdn/finetiks-mascot.png
```

## Previewing locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000/preview` (toggle `?locale=id` / `?locale=en`)
to see the email rendered with fixture data, and
`http://localhost:3000/preview/pdf?locale=id` for the PDF. Both use
`lib/report/fixture.ts` — not connected to the live calculator. Delete
`app/preview` once you're happy with the templates; it's QA-only.

## Tuning copy

All Indonesian and English strings live in `lib/i18n/id.ts` and
`lib/i18n/en.ts`, typed against `lib/i18n/dictionary.ts` so both stay in
sync. Number/date formatting (`Rp 1.001.824.200` vs `Rp 1,001,824,200`,
`5 Agustus 2026` vs `August 5, 2026`) is centralized in `lib/format.ts`.
