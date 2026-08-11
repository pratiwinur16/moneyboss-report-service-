import { renderToBuffer } from "@react-pdf/renderer";
import { ReportDocument } from "./ReportDocument";
import { getCopy } from "../i18n";
import type { ReportData } from "../report/types";

/** Renders the full-detail report to a PDF buffer, ready to attach to the summary email. */
export async function renderReportPdf(data: ReportData): Promise<Buffer> {
  const copy = getCopy(data.locale);
  return renderToBuffer(<ReportDocument data={data} copy={copy} />);
}
