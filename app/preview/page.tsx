import { renderReportEmail } from "@/lib/email/renderReportEmail";
import { buildFixtureReportData } from "@/lib/report/fixture";
import type { Locale } from "@/lib/report/types";

/**
 * Local QA helper only — lets you eyeball the summary email and the PDF
 * report with fixture data. Not part of the integration surface; delete
 * this route (and app/preview/pdf) once you're happy with the templates.
 */
export default async function PreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ locale?: string }>;
}) {
  const { locale: rawLocale } = await searchParams;
  const locale: Locale = rawLocale === "en" ? "en" : "id";
  const data = buildFixtureReportData(locale);
  const { subject, html } = renderReportEmail(data);

  return (
    <main style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ fontSize: 20, marginBottom: 4 }}>Report template preview</h1>
      <p style={{ color: "#666", marginBottom: 16 }}>
        Fixture data only — not connected to the live calculator.
      </p>
      <nav style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <a href="/preview?locale=id" aria-current={locale === "id"}>
          Bahasa Indonesia
        </a>
        <a href="/preview?locale=en" aria-current={locale === "en"}>
          English
        </a>
        <a href={`/preview/pdf?locale=${locale}`} target="_blank">
          Open PDF ({locale})
        </a>
      </nav>
      <p style={{ marginBottom: 8 }}>
        <strong>Subject:</strong> {subject}
      </p>
      <iframe
        title="Email preview"
        srcDoc={html}
        style={{
          width: "100%",
          height: "1400px",
          border: "1px solid #ddd",
          borderRadius: 8,
        }}
      />
    </main>
  );
}
