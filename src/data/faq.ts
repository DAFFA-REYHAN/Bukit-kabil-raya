export interface FaqItem {
  question: string;
  answer: string;
  link?: {
    label: string;
    href: string;
  };
}

export const faqs: FaqItem[] = [
  {
    question: 'Jenis limbah dan material apa saja yang ditangani PT. Bukit Kabil Raya?',
    answer:
      'Kami menangani pengumpulan dan pengangkutan sampah domestik serta limbah industri tidak berbahaya (non-B3), jual beli scrap dan material bekas bernilai ekonomis (besi, kertas, karton, plastik industri), angkutan barang umum, serta pengolahan air limbah domestik dan tank cleaning.',
  },
  {
    question: 'Apakah PT. Bukit Kabil Raya memiliki izin usaha dan dokumen lingkungan resmi?',
    answer:
      'Ya. Perusahaan kami telah terdaftar resmi dengan NIB 2510230007298 (KBLI 38110, 46695, dan 46696), mengantongi SPPL terverifikasi, serta disahkan oleh Kemenkumham RI melalui SK AHU-0080152.AH.01.01.TAHUN 2023. Dokumen asli tersedia untuk proses verifikasi vendor.',
  },
  {
    question: 'Kawasan industri mana saja di Batam yang dilayani?',
    answer:
      'Armada kami melayani seluruh wilayah Pulau Batam, termasuk kawasan industri utama seperti Kabil Industrial Estate, Batamindo, Batu Ampar, Tanjung Uncang, Sekupang, Panbil, Tunas, dan Nongsa, maupun area komersial dan perumahan.',
  },
  {
    question: 'Bagaimana skema jadwal pengangkutan dan kontrak kerja samanya?',
    answer:
      'Kami menyediakan layanan fleksibel sesuai kebutuhan operasional klien: mulai dari pengangkutan rutin terjadwal harian/mingguan dengan kontrak kerja sama tahunan, hingga permintaan penarikan kontainer insidental (on-call).',
  },
  {
    question: 'Bagaimana hubungan PT. Bukit Kabil Raya dengan DDT Group?',
    answer:
      'PT. Bukit Kabil Raya merupakan bagian dari DDT Group (PT. Dwi Damar Tirta) sehingga didukung standar manajemen mutu, keandalan armada, serta jaringan operasional industri yang telah berpengalaman di Batam.',
    link: {
      label: 'Kunjungi situs resmi DDT Group (dwidamartirta.co.id)',
      href: 'https://dwidamartirta.co.id',
    },
  },
];
