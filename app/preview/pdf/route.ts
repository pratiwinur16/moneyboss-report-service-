import { NextRequest } from "next/server";
import { renderReportPdf } from "@/lib/pdf/renderReportPdf";
import { buildFixtureReportData } from "@/lib/report/fixture";
import type { Locale } from "@/lib/report/types";

/**
 * Local QA helper only — renders the PDF for the fixture data so you can
 * eyeball it in the browser. Not meant to be called by the calculator site;
 * that integration is documented in README.md instead.
 */
export async function GET(request: NextRequest) {
  const locale = (request.nextUrl.searchParams.get("locale") ?? "id") as Locale;
  const data = buildFixtureReportData(locale === "en" ? "en" : "id");
  const buffer = await renderReportPdf(data);

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "inline; filename=preview-report.pdf",
    },
  });
}
