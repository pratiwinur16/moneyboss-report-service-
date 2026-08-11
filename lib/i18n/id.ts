import type { ReportCopy } from "./dictionary";

export const id: ReportCopy = {
  common: {
    brand: "FINETIKS",
    productName: "Kalkulator Financial Stress MoneyBoss",
  },
  email: {
    subject: (name) => `${name}, laporan financial stress perusahaan kamu sudah siap`,
    preheader: "Ringkasan estimasi kerugian tahunan akibat financial stress karyawan. Rincian lengkap ada di lampiran.",
    greeting: (name) => `Hai ${name},`,
    intro: (company) =>
      `Terima kasih sudah meluangkan waktu untuk mencoba Kalkulator Financial Stress dari MoneyBoss by Finetiks untuk ${company}. Kami sudah rangkum hasil perhitungannya di bawah ini, supaya kamu bisa langsung lihat gambaran besarnya sebelum masuk ke detail.`,
    summaryEyebrow: "Estimasi kerugian tahunan",
    annualLossLabel: "Estimasi kerugian tahunan",
    salaryEquivalent: (n) => `Setara ${n} gaji tahunan karyawan`,
    payrollEquivalent: (n) => `Setara ${n} bulan total payroll`,
    topDriverLabel: "Penyebab kerugian terbesar",
    savingsLabel: (cutPct) => `Potensi penghematan (target pemangkasan ${cutPct}%)`,
    ctaTitle: "Laporan lengkap kamu ada di lampiran",
    ctaBody:
      "Kami sudah siapkan rincian lengkapnya untuk kamu, mulai dari pembagian biaya per kategori, metodologi perhitungan, sampai langkah-langkah yang bisa diambil leadership. Semuanya ada di PDF terlampir, tinggal dibuka dan siap dibagikan ke tim.",
    attachmentName: "Laporan-Financial-Stress-MoneyBoss.pdf",
    noticeTitle: "Perhatian:",
    noticeBody:
      "Jaga kerahasiaan data kamu! Informasi dari FINETIKS hanya dikirim melalui alamat email resmi dan akun media sosial resmi FINETIKS.",
    closing: "Terima kasih,",
    teamSignature: "FINETIKS Team",
    helpTitle: "Butuh bantuan lebih lanjut? Hubungi kami di:",
    whatsappLabel: "+6285179912745 (WhatsApp Only)",
    emailLabel: "support@finetiks.com",
    socialTitle: "Follow our social media:",
    footerCopyright: (year) => `Copyright © ${year}. Semua hak dilindungi undang-undang / All rights reserved`,
    footerLegal:
      "PT FINETIKS Inovasi Indonesia terdaftar di OJK dan diawasi BANK INDONESIA serta bekerjasama dengan Bank VICTORIA",
  },
  pdf: {
    title: "Laporan Financial Stress",
    coverSubtitle: "Estimasi biaya financial stress karyawan terhadap perusahaan Anda",
    preparedFor: "Disiapkan untuk",
    noCompany: "Tim Anda",
    generatedOn: "Dibuat pada",
    sectionOverview: "Ringkasan Tim",
    headcountLabel: "Jumlah karyawan",
    stressedLabel: "Estimasi karyawan yang mengalami financial stress",
    avgSalaryLabel: "Rata-rata gaji bulanan",
    sectionAnnualLoss: "Estimasi Kerugian Tahunan",
    salaryEquivalentLabel: "Setara dengan gaji tahunan",
    payrollEquivalentLabel: "Setara dengan bulan payroll",
    sectionBreakdown: "Dari Mana Kerugian Ini Berasal",
    breakdown: {
      productivity: {
        label: "Hilangnya produktivitas",
        description:
          "Karyawan yang stres finansial lebih sulit fokus, sehingga sebagian jam kerja berbayar hilang karena distraksi memikirkan kondisi keuangan pribadi.",
      },
      absence: {
        label: "Tambahan ketidakhadiran",
        description:
          "Karyawan yang mengalami financial stress cenderung mengambil lebih banyak hari absen tak terencana dibanding rekan kerja lainnya.",
      },
      turnover: {
        label: "Biaya turnover",
        description:
          "Financial stress meningkatkan risiko karyawan resign, dan setiap penggantian karyawan membutuhkan biaya rekrutmen serta onboarding.",
      },
    },
    sectionSavings: "Potensi Penghematan",
    savingsIntro: (cutPct) =>
      `Jika perusahaan berhasil memangkas biaya ini sebesar ${cutPct}%, berikut estimasi penghematan tahunannya.`,
    savingsLabel: "Estimasi penghematan tahunan",
    sectionMethodology: "Metodologi & Asumsi",
    methodologyIntro:
      "Angka pada laporan ini adalah estimasi berbasis riset kesejahteraan finansial karyawan, dihitung dari data yang Anda masukkan pada kalkulator. Gunakan angka ini sebagai titik awal diskusi dengan leadership, bukan angka akuntansi final.",
    methodologyPoints: [
      "Sekitar 2 dari 3 karyawan diasumsikan mengalami financial stress, mengacu pada berbagai survei kesejahteraan finansial di tempat kerja.",
      "Hilangnya produktivitas dihitung dari estimasi persentase jam kerja berbayar yang hilang akibat distraksi finansial pada karyawan yang stres.",
      "Tambahan ketidakhadiran dihitung dari estimasi hari absen tak terencana ekstra per tahun, dikalikan upah harian.",
      "Biaya turnover dihitung dari kenaikan risiko resign akibat financial stress, dikalikan estimasi biaya penggantian karyawan sebagai persentase dari gaji tahunan.",
    ],
    disclaimer:
      "Laporan ini adalah estimasi untuk tujuan edukasi dan perencanaan internal, bukan nasihat keuangan, aktuaria, atau akuntansi.",
    footerContact: "Ada pertanyaan tentang laporan ini? Hubungi support@finetiks.com",
    footerLegal:
      "PT FINETIKS Inovasi Indonesia terdaftar di OJK dan diawasi BANK INDONESIA serta bekerjasama dengan Bank VICTORIA.",
  },
};
