import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        padding: 24,
        fontFamily: "system-ui, sans-serif",
        maxWidth: 640,
      }}
    >
      <h1 style={{ fontSize: 22, marginBottom: 8 }}>
        MoneyBoss report service
      </h1>
      <p style={{ color: "#555", lineHeight: 1.6 }}>
        This repo holds the bilingual summary email and full-detail PDF
        templates for the MoneyBoss Financial Stress Calculator report. See{" "}
        <Link href="/preview">/preview</Link> to view them with sample data,
        and <code>README.md</code> for how to wire them into the calculator
        site&apos;s backend via Resend.
      </p>
    </main>
  );
}
