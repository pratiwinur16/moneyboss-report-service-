import { Document, Page, View, Text, StyleSheet } from "@react-pdf/renderer";
import type { ReportData } from "../report/types";
import type { ReportCopy } from "../i18n/dictionary";
import { breakdownKeys } from "../i18n/dictionary";
import {
  formatIDR,
  formatMultiple,
  formatCount,
  formatPct,
  formatDate,
} from "../format";

// Matches the FINETIKS design system guide (Poppins, primary purple
// #6C5EEB, cyan #18B6D9, soft neutrals) — kept in sync manually with
// lib/email/renderReportEmail.ts's palette.
const colors = {
  ink: "#344258",
  subtle: "#6F7F95",
  faint: "#9DAABD",
  brandBlue: "#18B6D9",
  brandBlueDark: "#139FC8",
  panelBg: "#F6F8FB",
  lossBg: "#FBEFE4",
  savingsBg: "#F6F8FB",
  divider: "#E7EDF5",
  productivity: "#6C5EEB",
  absence: "#FFB84D",
  turnover: "#FF5F6D",
};

const styles = StyleSheet.create({
  page: {
    paddingTop: 44,
    paddingBottom: 56,
    paddingHorizontal: 44,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: colors.ink,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  brandMark: {
    width: 20,
    height: 20,
    borderRadius: 6,
    backgroundColor: colors.brandBlue,
    marginRight: 8,
  },
  brandWordmark: {
    fontFamily: "Helvetica-Bold",
    fontSize: 13,
    letterSpacing: 0.5,
    color: colors.ink,
  },
  productTag: {
    fontSize: 9,
    color: colors.subtle,
  },
  divider: {
    height: 3,
    backgroundColor: colors.brandBlue,
    borderRadius: 2,
    marginBottom: 22,
  },
  title: {
    fontFamily: "Helvetica-Bold",
    fontSize: 22,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 11,
    color: colors.subtle,
    marginBottom: 14,
  },
  metaRow: {
    flexDirection: "row",
    marginBottom: 22,
  },
  metaBlock: {
    marginRight: 32,
  },
  metaLabel: {
    fontSize: 8,
    color: colors.faint,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  metaValue: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
  },
  sectionTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 13,
    marginBottom: 8,
    marginTop: 16,
  },
  statRow: {
    flexDirection: "row",
    gap: 10,
  },
  statCell: {
    flex: 1,
    backgroundColor: colors.panelBg,
    borderRadius: 8,
    padding: 10,
  },
  statLabel: {
    fontSize: 8.5,
    color: colors.subtle,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
  },
  lossPanel: {
    backgroundColor: colors.lossBg,
    borderRadius: 10,
    padding: 14,
  },
  lossLabel: {
    fontSize: 9,
    color: colors.subtle,
    marginBottom: 4,
  },
  lossValue: {
    fontSize: 28,
    fontFamily: "Helvetica-Bold",
    marginBottom: 10,
  },
  lossEquivRow: {
    flexDirection: "row",
    gap: 24,
  },
  lossEquivText: {
    fontSize: 9.5,
    color: colors.ink,
  },
  lossEquivBold: {
    fontFamily: "Helvetica-Bold",
  },
  breakdownRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  breakdownChip: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 3,
    marginRight: 8,
  },
  breakdownBody: {
    flex: 1,
  },
  breakdownLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  breakdownLabel: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10.5,
  },
  breakdownAmount: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10.5,
  },
  breakdownDescription: {
    fontSize: 9,
    color: colors.subtle,
    lineHeight: 1.4,
    marginBottom: 5,
    maxWidth: 380,
  },
  barTrack: {
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.divider,
    width: "100%",
  },
  barFill: {
    height: 5,
    borderRadius: 3,
  },
  barPct: {
    fontSize: 8,
    color: colors.faint,
    marginTop: 3,
  },
  savingsPanel: {
    backgroundColor: colors.savingsBg,
    borderRadius: 10,
    padding: 14,
  },
  savingsIntro: {
    fontSize: 9.5,
    color: colors.ink,
    marginBottom: 10,
    lineHeight: 1.4,
  },
  savingsValue: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
  },
  methodologyIntro: {
    fontSize: 9.5,
    color: colors.ink,
    lineHeight: 1.5,
    marginBottom: 10,
  },
  methodologyPoint: {
    flexDirection: "row",
    marginBottom: 6,
  },
  methodologyBullet: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.brandBlue,
    marginTop: 4,
    marginRight: 8,
  },
  methodologyText: {
    fontSize: 9.5,
    color: colors.ink,
    lineHeight: 1.45,
    flex: 1,
  },
  disclaimer: {
    fontSize: 8.5,
    color: colors.faint,
    marginTop: 14,
    lineHeight: 1.4,
    fontStyle: "italic",
  },
  footer: {
    position: "absolute",
    bottom: 24,
    left: 44,
    right: 44,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  footerText: {
    fontSize: 8,
    color: colors.faint,
  },
});

const breakdownColor: Record<(typeof breakdownKeys)[number], string> = {
  productivity: colors.productivity,
  absence: colors.absence,
  turnover: colors.turnover,
};

interface ReportDocumentProps {
  data: ReportData;
  copy: ReportCopy;
}

export function ReportDocument({ data, copy }: ReportDocumentProps) {
  const { recipient, inputs, results } = data;
  const generatedAt = data.meta?.generatedAt ?? new Date().toISOString();

  return (
    <Document
      title={`${copy.pdf.title} — ${recipient.company ?? recipient.name}`}
      author="Finetiks"
    >
      <Page size="A4" style={styles.page} wrap>
        <View style={styles.headerRow} fixed>
          <View style={styles.brandRow}>
            <View style={styles.brandMark} />
            <Text style={styles.brandWordmark}>{copy.common.brand}</Text>
          </View>
          <Text style={styles.productTag}>{copy.common.productName}</Text>
        </View>
        <View style={styles.divider} fixed />

        <Text style={styles.title}>{copy.pdf.title}</Text>
        <Text style={styles.subtitle}>{copy.pdf.coverSubtitle}</Text>

        <View style={styles.metaRow}>
          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>{copy.pdf.preparedFor}</Text>
            <Text style={styles.metaValue}>
              {recipient.company ?? recipient.name}
            </Text>
          </View>
          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>{copy.pdf.generatedOn}</Text>
            <Text style={styles.metaValue}>
              {formatDate(generatedAt, data.locale)}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>{copy.pdf.sectionOverview}</Text>
        <View style={styles.statRow}>
          <View style={styles.statCell}>
            <Text style={styles.statLabel}>{copy.pdf.headcountLabel}</Text>
            <Text style={styles.statValue}>
              {formatCount(inputs.headcount, data.locale)}
            </Text>
          </View>
          <View style={styles.statCell}>
            <Text style={styles.statLabel}>{copy.pdf.stressedLabel}</Text>
            <Text style={styles.statValue}>
              {formatCount(inputs.stressedCount, data.locale)}
            </Text>
          </View>
          <View style={styles.statCell}>
            <Text style={styles.statLabel}>{copy.pdf.avgSalaryLabel}</Text>
            <Text style={styles.statValue}>
              {formatIDR(inputs.monthlySalaryIDR, data.locale)}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>{copy.pdf.sectionAnnualLoss}</Text>
        <View style={styles.lossPanel}>
          <Text style={styles.lossLabel}>{copy.email.annualLossLabel}</Text>
          <Text style={styles.lossValue}>
            {formatIDR(results.annualLossIDR, data.locale)}
          </Text>
          <View style={styles.lossEquivRow}>
            <Text style={styles.lossEquivText}>
              {copy.pdf.salaryEquivalentLabel}:{" "}
              <Text style={styles.lossEquivBold}>
                {formatMultiple(results.salaryEquivalent, data.locale)}
              </Text>
            </Text>
            <Text style={styles.lossEquivText}>
              {copy.pdf.payrollEquivalentLabel}:{" "}
              <Text style={styles.lossEquivBold}>
                {formatMultiple(results.payrollMonthsEquivalent, data.locale)}
              </Text>
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>{copy.pdf.sectionBreakdown}</Text>
        <View>
          {breakdownKeys.map((key) => {
            const item = results.breakdown[key];
            const label = copy.pdf.breakdown[key];
            return (
              <View style={styles.breakdownRow} key={key} wrap={false}>
                <View
                  style={[
                    styles.breakdownChip,
                    { backgroundColor: breakdownColor[key] },
                  ]}
                />
                <View style={styles.breakdownBody}>
                  <View style={styles.breakdownLabelRow}>
                    <Text style={styles.breakdownLabel}>{label.label}</Text>
                    <Text style={styles.breakdownAmount}>
                      {formatIDR(item.amountIDR, data.locale)}
                    </Text>
                  </View>
                  <Text style={styles.breakdownDescription}>
                    {label.description}
                  </Text>
                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.barFill,
                        {
                          width: `${Math.min(100, Math.max(0, item.sharePct))}%`,
                          backgroundColor: breakdownColor[key],
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.barPct}>
                    {formatPct(item.sharePct)}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>{copy.pdf.sectionSavings}</Text>
        <View style={styles.savingsPanel} wrap={false}>
          <Text style={styles.savingsIntro}>
            {copy.pdf.savingsIntro(results.cutTargetPct)}
          </Text>
          <Text style={styles.lossLabel}>{copy.pdf.savingsLabel}</Text>
          <Text style={styles.savingsValue}>
            {formatIDR(results.estimatedSavingsIDR, data.locale)}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>{copy.pdf.sectionMethodology}</Text>
        <Text style={styles.methodologyIntro}>
          {copy.pdf.methodologyIntro}
        </Text>
        <View>
          {copy.pdf.methodologyPoints.map((point, i) => (
            <View style={styles.methodologyPoint} key={i} wrap={false}>
              <View style={styles.methodologyBullet} />
              <Text style={styles.methodologyText}>{point}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.disclaimer}>{copy.pdf.disclaimer}</Text>

        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>{copy.pdf.footerContact}</Text>
          <Text
            style={styles.footerText}
            render={({ pageNumber, totalPages }) =>
              `${pageNumber} / ${totalPages}`
            }
          />
        </View>
      </Page>
    </Document>
  );
}
