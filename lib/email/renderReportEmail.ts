import type { ReportData } from "../report/types";
import { getCopy } from "../i18n";
import { breakdownKeys, type BreakdownKey } from "../i18n/dictionary";
import { formatIDR, formatMultiple, formatCount, formatPct } from "../format";
import { escapeHtml } from "../html";
import { EMAIL_LOGO_URL, EMAIL_MASCOT_URL } from "./assets";
import {
  PHONE_ICON,
  MAIL_ICON,
  INSTAGRAM_ICON,
  LINKEDIN_ICON,
  YOUTUBE_ICON,
  TIKTOK_ICON,
  WHATSAPP_ICON,
} from "./footerIcons";
import {
  GROUP_ICON_PATH,
  GROUP_ICON_VIEWBOX,
  PAYMENTS_ICON_PATH,
  PAYMENTS_ICON_VIEWBOX,
  SENTIMENT_STRESSED_ICON_PATH,
  SENTIMENT_STRESSED_ICON_VIEWBOX,
} from "./statIcons";

/**
 * Colors, radii, and shadows are pulled from the FINETIKS design system
 * guide (Poppins, primary purple #6C5EEB, cyan #18B6D9, soft neutrals).
 * Kept in sync manually with lib/pdf/ReportDocument.tsx's palette.
 */
const colors = {
  textPrimary: "#344258",
  textSecondary: "#6F7F95",
  textMuted: "#9DAABD",
  primaryPurple: "#6C5EEB",
  cyan: "#18B6D9",
  warning: "#FFB84D",
  warningIcon: "#FF9B02",
  logoBlack: "#171717",
  bgSoft: "#EEF3F8",
  surface: "#FFFFFF",
  surfaceSoft: "#F6F8FB",
  border: "#E7EDF5",
  purpleTint: "#EDEBFC",
  cyanTint: "#E6F7FB",
  warningTint: "#FFF3E0",
  lossBg: "#E7E5FC",
  noticeBg: "#FEF6DD",
  noticeText: "#7A5B00",
  footerBg: "#F8FAFC",
  footerBorder: "#B7D3EA",
  footerDivider: "rgba(155, 191, 203, 0.35)",
  footerText: "#475569",
};

const breakdownColor: Record<BreakdownKey, string> = {
  productivity: "#6C5EEB",
  absence: "#FFB84D",
  turnover: "#FF5F6D",
};

const cardShadow = "0 8px 24px rgba(40, 52, 76, 0.08)";
const fontStack =
  "'Poppins', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

export function renderReportEmail(data: ReportData): RenderedEmail {
  const copy = getCopy(data.locale);
  const { recipient, inputs, results } = data;

  const name = escapeHtml(recipient.name);
  const company = escapeHtml(recipient.company ?? "");

  // footerCopyright() always starts with this prefix (see lib/i18n/id.ts, en.ts) —
  // split deterministically here instead of parsing the rendered string.
  const copyrightYear = new Date().getFullYear();
  const copyrightPrefix = `Copyright © ${copyrightYear}`;
  const copyrightFull = copy.email.footerCopyright(copyrightYear);
  const copyrightSuffix = copyrightFull.startsWith(copyrightPrefix)
    ? copyrightFull.slice(copyrightPrefix.length)
    : copyrightFull;

  const topDriverKey = breakdownKeys.reduce((top, key) =>
    results.breakdown[key].sharePct > results.breakdown[top].sharePct
      ? key
      : top,
  breakdownKeys[0]);
  const topDriver = results.breakdown[topDriverKey];
  const topDriverLabel = escapeHtml(copy.pdf.breakdown[topDriverKey].label);
  const topDriverColor = breakdownColor[topDriverKey];

  const subject = copy.email.subject(recipient.name);

  // Icon badge: fixed 32x32 square, SVG centered via table cell (email-safe
  // centering).
  const iconBadge = (pathD: string, viewBox: string, bg: string, iconColor: string) => `
    <table role="presentation" width="32" height="32" cellpadding="0" cellspacing="0" style="background:${bg};border-radius:10px;">
      <tr>
        <td width="32" height="32" align="center" valign="middle">
          <svg width="16" height="16" viewBox="${viewBox}" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;">
            <path d="${pathD}" fill="${iconColor}"/>
          </svg>
        </td>
      </tr>
    </table>`;

  // Icon + label/value row within a single card. The label stays a regular
  // weight in the secondary color so the bold value keeps top billing (the
  // number is what matters, the label is just context) — stacking rows in
  // one card instead of side-by-side boxes also means there's no cross-card
  // height alignment to break when a label wraps.
  const listRow = (iconHtml: string, label: string, value: string) => `
    <tr>
      <td width="32" valign="middle" style="padding:14px 0;">${iconHtml}</td>
      <td valign="middle" style="padding:14px 0 14px 12px;font-size:13.5px;font-weight:400;color:${colors.textSecondary};">${escapeHtml(label)}</td>
      <td align="right" valign="middle" style="padding:14px 0;padding-left:16px;font-size:15px;font-weight:700;color:${colors.textPrimary};white-space:nowrap;">${escapeHtml(value)}</td>
    </tr>`;

  const listDivider = `
    <tr><td colspan="3" style="padding:0;"><div style="height:1px;background:${colors.border};"></div></td></tr>`;

  const html = `<!DOCTYPE html>
<html lang="${data.locale}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <title>${escapeHtml(subject)}</title>
    <!--[if !mso]><!-->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <!--<![endif]-->
  </head>
  <body style="margin:0;padding:0;background:${colors.bgSoft};font-family:${fontStack};">
    <span style="display:none;font-size:1px;color:${colors.bgSoft};line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
      ${escapeHtml(copy.email.preheader)}
    </span>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${colors.bgSoft};padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;background:${colors.surface};border:1px solid ${colors.border};border-radius:24px;box-shadow:${cardShadow};overflow:hidden;">

            <!-- Header -->
            <tr>
              <td style="padding:32px 40px 18px 40px;">
                <img src="${EMAIL_LOGO_URL}" alt="${escapeHtml(copy.common.brand)}" height="36" style="height:36px;display:block;" />
              </td>
            </tr>
            <tr>
              <td style="padding:0 40px;">
                <div style="height:2px;background:${colors.logoBlack};border-radius:2px;"></div>
              </td>
            </tr>

            <!-- Mascot -->
            <tr>
              <td align="center" style="padding:24px 40px 0 40px;">
                <img src="${EMAIL_MASCOT_URL}" alt="" width="80" style="width:80px;display:block;" />
              </td>
            </tr>

            <!-- Greeting -->
            <tr>
              <td style="padding:16px 40px 0 40px;">
                <p style="margin:0 0 10px 0;font-size:18px;font-weight:600;color:${colors.textPrimary};">${copy.email.greeting(name)}</p>
                <p style="margin:0;font-size:14px;line-height:1.6;color:${colors.textSecondary};">${copy.email.intro(company || copy.pdf.noCompany)}</p>
              </td>
            </tr>

            <!-- Team Overview -->
            <tr>
              <td style="padding:28px 40px 0 40px;">
                <p style="margin:0 0 14px 0;font-size:18px;font-weight:600;color:${colors.textPrimary};">${escapeHtml(copy.pdf.sectionOverview)}</p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${colors.surfaceSoft};border-radius:16px;">
                  <tr>
                    <td style="padding:2px 20px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                        ${listRow(iconBadge(GROUP_ICON_PATH, GROUP_ICON_VIEWBOX, colors.purpleTint, colors.primaryPurple), copy.pdf.headcountLabel, formatCount(inputs.headcount, data.locale))}
                        ${listDivider}
                        ${listRow(iconBadge(SENTIMENT_STRESSED_ICON_PATH, SENTIMENT_STRESSED_ICON_VIEWBOX, colors.warningTint, colors.warningIcon), copy.pdf.stressedLabel, formatCount(inputs.stressedCount, data.locale))}
                        ${listDivider}
                        ${listRow(iconBadge(PAYMENTS_ICON_PATH, PAYMENTS_ICON_VIEWBOX, colors.cyanTint, colors.cyan), copy.pdf.avgSalaryLabel, formatIDR(inputs.monthlySalaryIDR, data.locale))}
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Estimated Annual Loss -->
            <tr>
              <td style="padding:28px 40px 0 40px;">
                <p style="margin:0 0 14px 0;font-size:18px;font-weight:600;color:${colors.textPrimary};">${escapeHtml(copy.email.annualLossLabel)}</p>
                <div style="background:${colors.lossBg};border-radius:20px;padding:24px;">
                  <p style="margin:0 0 6px 0;font-size:12.5px;color:${colors.textSecondary};">${escapeHtml(copy.email.summaryEyebrow)}</p>
                  <p style="margin:0 0 14px 0;font-size:36px;line-height:1.15;font-weight:700;color:${colors.textPrimary};">${formatIDR(results.annualLossIDR, data.locale)}</p>
                  <table role="presentation" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="font-size:13px;color:${colors.textSecondary};padding-right:24px;">
                        ${copy.email.salaryEquivalent(`<strong style="color:${colors.textPrimary};">${formatMultiple(results.salaryEquivalent, data.locale)}</strong>`)}
                      </td>
                      <td style="font-size:13px;color:${colors.textSecondary};">
                        ${copy.email.payrollEquivalent(`<strong style="color:${colors.textPrimary};">${formatMultiple(results.payrollMonthsEquivalent, data.locale)}</strong>`)}
                      </td>
                    </tr>
                  </table>
                </div>
              </td>
            </tr>

            <!-- Highlights card -->
            <tr>
              <td style="padding:20px 40px 0 40px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${colors.surfaceSoft};border-radius:16px;">
                  <tr>
                    <td style="padding:18px 20px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="padding-bottom:12px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                              <tr>
                                <td>
                                  <span style="display:inline-block;width:8px;height:8px;border-radius:4px;background:${topDriverColor};margin-right:6px;"></span>
                                  <span style="font-size:12.5px;color:${colors.textSecondary};">${escapeHtml(copy.email.topDriverLabel)}</span>
                                </td>
                                <td align="right" style="font-size:13px;font-weight:600;color:${colors.textPrimary};">${topDriverLabel} · ${formatPct(topDriver.sharePct)}</td>
                              </tr>
                            </table>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                              <tr>
                                <td style="font-size:12.5px;color:${colors.textSecondary};">${escapeHtml(copy.email.savingsLabel(results.cutTargetPct))}</td>
                                <td align="right" style="font-size:13px;font-weight:600;color:${colors.textPrimary};">${formatIDR(results.estimatedSavingsIDR, data.locale)}</td>
                              </tr>
                            </table>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- CTA -->
            <tr>
              <td style="padding:28px 40px 0 40px;">
                <p style="margin:0 0 6px 0;font-size:15px;font-weight:600;color:${colors.textPrimary};">${escapeHtml(copy.email.ctaTitle)}</p>
                <p style="margin:0;font-size:13.5px;line-height:1.6;color:${colors.textSecondary};">${escapeHtml(copy.email.ctaBody)}</p>
              </td>
            </tr>

            <!-- Closing -->
            <tr>
              <td style="padding:24px 40px 0 40px;">
                <p style="margin:0;font-size:14px;color:${colors.textPrimary};">${escapeHtml(copy.email.closing)}</p>
                <p style="margin:2px 0 0 0;font-size:14px;font-weight:600;color:${colors.logoBlack};">${escapeHtml(copy.email.teamSignature)}</p>
              </td>
            </tr>

            <!-- Notice -->
            <tr>
              <td style="padding:24px 40px 0 40px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${colors.noticeBg};border-radius:16px;">
                  <tr>
                    <td style="padding:14px 18px;font-size:12.5px;line-height:1.6;color:${colors.noticeText};">
                      <strong>${escapeHtml(copy.email.noticeTitle)}</strong> ${escapeHtml(copy.email.noticeBody)}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer (matches Figma node 10669:18134 "Footer Container", scaled down) -->
            <tr>
              <td style="padding:24px 40px 28px 40px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${colors.footerBg};border:1px solid ${colors.footerBorder};border-radius:12px;">
                  <tr>
                    <td style="padding:22px;">

                      <p style="margin:0 0 14px 0;font-size:13px;font-weight:700;color:${colors.footerText};">${escapeHtml(copy.email.helpTitle)}</p>

                      <table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:6px;">
                        <tr>
                          <td width="32" style="width:32px;"><img src="${PHONE_ICON}" width="32" height="32" alt="" style="display:block;width:32px;height:32px;" /></td>
                          <td style="padding-left:10px;font-size:12px;font-weight:700;color:${colors.footerText};">${escapeHtml(copy.email.whatsappLabel)}</td>
                        </tr>
                      </table>
                      <table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:16px;">
                        <tr>
                          <td width="32" style="width:32px;"><img src="${MAIL_ICON}" width="32" height="32" alt="" style="display:block;width:32px;height:32px;" /></td>
                          <td style="padding-left:10px;font-size:12px;font-weight:700;color:${colors.footerText};">${escapeHtml(copy.email.emailLabel)}</td>
                        </tr>
                      </table>

                      <p style="margin:0 0 10px 0;font-size:13px;font-weight:700;color:${colors.footerText};">${escapeHtml(copy.email.socialTitle)}</p>
                      <table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:16px;">
                        <tr>
                          <td style="padding-right:10px;"><img src="${INSTAGRAM_ICON}" width="32" height="32" alt="Instagram" style="display:block;width:32px;height:32px;" /></td>
                          <td style="padding-right:10px;"><img src="${LINKEDIN_ICON}" width="32" height="32" alt="LinkedIn" style="display:block;width:32px;height:32px;" /></td>
                          <td style="padding-right:10px;"><img src="${YOUTUBE_ICON}" width="32" height="32" alt="YouTube" style="display:block;width:32px;height:32px;" /></td>
                          <td style="padding-right:10px;"><img src="${TIKTOK_ICON}" width="32" height="32" alt="TikTok" style="display:block;width:32px;height:32px;" /></td>
                          <td><img src="${WHATSAPP_ICON}" width="32" height="32" alt="WhatsApp" style="display:block;width:32px;height:32px;" /></td>
                        </tr>
                      </table>

                      <div style="height:1px;background:${colors.footerDivider};margin-bottom:16px;"></div>

                      <img src="${EMAIL_LOGO_URL}" alt="${escapeHtml(copy.common.brand)}" height="18" style="height:18px;display:block;margin-bottom:14px;" />

                      <p style="margin:0 0 8px 0;font-size:11.5px;line-height:1.5;color:${colors.footerText};"><strong>${escapeHtml(copyrightPrefix)}</strong>${escapeHtml(copyrightSuffix)}</p>
                      <p style="margin:0;font-size:11.5px;line-height:1.5;color:${colors.footerText};">${escapeHtml(copy.email.footerLegal)}</p>

                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    copy.email.greeting(recipient.name),
    "",
    copy.email.intro(recipient.company || copy.pdf.noCompany),
    "",
    `${copy.pdf.headcountLabel}: ${formatCount(inputs.headcount, data.locale)}`,
    `${copy.pdf.stressedLabel}: ${formatCount(inputs.stressedCount, data.locale)}`,
    `${copy.pdf.avgSalaryLabel}: ${formatIDR(inputs.monthlySalaryIDR, data.locale)}`,
    "",
    `${copy.email.annualLossLabel}: ${formatIDR(results.annualLossIDR, data.locale)}`,
    `${copy.email.salaryEquivalent(formatMultiple(results.salaryEquivalent, data.locale))}`,
    `${copy.email.payrollEquivalent(formatMultiple(results.payrollMonthsEquivalent, data.locale))}`,
    `${copy.email.topDriverLabel}: ${copy.pdf.breakdown[topDriverKey].label} (${formatPct(topDriver.sharePct)})`,
    `${copy.email.savingsLabel(results.cutTargetPct)}: ${formatIDR(results.estimatedSavingsIDR, data.locale)}`,
    "",
    copy.email.ctaBody,
    "",
    copy.email.closing,
    copy.email.teamSignature,
  ].join("\n");

  return { subject, html, text };
}
