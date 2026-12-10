export interface NavLink {
  label: string;
  href: string;
}

export interface Highlight {
  icon: 'calendar' | 'map' | 'badge' | 'users';
  value: string;
  label: string;
  description: string;
}

export interface LegalDocument {
  id: string;
  title: string;
  number: string;
  note: string;
  /** Path gambar pratinjau ber-watermark di /public/images/permits (opsional). */
  previewImage?: string;
}

export interface Leader {
  role: string;
  name: string;
}

export const company = {
  name: 'PT. Bukit Kabil Raya',
  shortName: 'BKR',
  foundedYear: 2023,
  tagline: 'Pengangkut & Pengelola Sampah Domestik dan Scrap Terpercaya di Batam',
  description:
    'Solusi logistik limbah non-B3, sirkulasi material bekas (scrap), angkutan barang umum, dan pengolahan air limbah domestik yang cepat, aman, serta 100% patuh terhadap regulasi lingkungan hidup.',
  profile:
    'PT. Bukit Kabil Raya merupakan bagian dari DDT Group yang berdiri di Pulau Batam pada tahun 2023 untuk menghadirkan layanan pengelolaan limbah domestik, perdagangan scrap, logistik barang umum, dan pengolahan air limbah yang cepat, tepat, dan bertanggung jawab.',
  parentGroup: {
    name: 'DDT Group',
    legalName: 'PT. Dwi Damar Tirta',
    url: 'https://dwidamartirta.co.id',
    logo: '/images/clients/ddt.png',
    label: 'Bagian dari DDT Group',
    description:
      'Sebagai bagian dari DDT Group (PT. Dwi Damar Tirta), PT. Bukit Kabil Raya didukung standar manajemen, keandalan armada, serta jaringan operasional industri yang telah teruji di Pulau Batam.',
  },
  vision:
    'Menjadi perusahaan pengolah limbah profesional yang ramah lingkungan dan bertanggung jawab, mengurangi polusi untuk masa depan yang lebih baik.',
  address:
    'Taman Golf Residence 3 Blok N2 No. 27, Lantai 3, Kel. Sukajadi, Kec. Batam Kota, Kota Batam, Kepulauan Riau 29432',
  phone: '0778 3720880',
  phoneHref: 'tel:+627783720880',
  // TODO: ganti dengan email domain resmi perusahaan saat website tayang.
  email: 'bukitkabilraya@gmail.com',
  // WhatsApp PIC: Muh. Sidik (0877-0835-6265)
  whatsapp: '6287708356265',
  whatsappDisplay: '0877-0835-6265 (Sidik)',
  companyProfilePdf: '/docs/Company-Profile-PT-Bukit-Kabil-Raya-2026.pdf',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Taman+Golf+Residence+3+Sukajadi+Batam+Kota',
} as const;

export const navLinks: NavLink[] = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Armada', href: '#armada' },
  { label: 'Legalitas', href: '#legalitas' },
  { label: 'Klien', href: '#klien' },
  { label: 'Tentang Kami', href: '#tentang' },
];

export const highlights: Highlight[] = [
  {
    icon: 'calendar',
    value: '2023',
    label: 'Tahun Berdiri',
    description: 'Beroperasi dengan standar manajemen modern.',
  },
  {
    icon: 'map',
    value: 'Pulau Batam',
    label: 'Basis Operasi',
    description: 'Melayani seluruh kawasan industri & komersial Batam.',
  },
  {
    icon: 'badge',
    value: 'NIB & SPPL',
    label: 'Legalitas Resmi',
    description: 'Terdaftar resmi dengan KBLI 38110, 46695, dan 46696.',
  },
  {
    icon: 'users',
    value: '14+ Klien',
    label: 'Mitra Industri',
    description: 'Dipercaya perusahaan multinasional dan galangan kapal.',
  },
];

export const compliancePoints = [
  {
    title: 'Kepatuhan Regulasi Nasional',
    description:
      'Menjalankan seluruh operasional sesuai peraturan perundang-undangan yang berlaku.',
  },
  {
    title: 'Standar Baku Mutu Lingkungan',
    description: 'Prosedur kerja dirancang untuk memenuhi standar pengelolaan lingkungan hidup.',
  },
  {
    title: 'Kelestarian Jangka Panjang',
    description:
      'Komitmen penuh dalam menekan dampak polusi dan menjaga kebersihan kawasan industri.',
  },
];

export const legalDocuments: LegalDocument[] = [
  {
    id: 'nib',
    title: 'Nomor Induk Berusaha (NIB)',
    number: '2510230007298',
    note: 'KBLI 38110, 46695, 46696',
  },
  {
    id: 'sppl',
    title: 'Surat Pernyataan Pengelolaan Lingkungan (SPPL)',
    number: 'Terdaftar & Terverifikasi',
    note: 'Dokumen lingkungan hidup',
  },
  {
    id: 'sk-kemenkumham',
    title: 'SK Pengesahan Kemenkumham RI',
    number: 'AHU-0080152.AH.01.01.TAHUN 2023',
    note: 'Pengesahan badan hukum perseroan',
  },
];

export const leaders: Leader[] = [
  { role: 'Komisaris', name: 'M. Ferdyan' },
  { role: 'Direktur Utama', name: 'Syafriadi Syam' },
  { role: 'Direktur', name: 'Muh. Sidik' },
];
