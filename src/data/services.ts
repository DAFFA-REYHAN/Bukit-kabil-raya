export type ServiceIcon = 'trash' | 'recycle' | 'truck' | 'droplets';

export interface Service {
  number: string;
  icon: ServiceIcon;
  title: string;
  description: string;
  targets: string;
  /** Nilai yang dipakai di dropdown form RFQ. */
  formOption: string;
}

export const services: Service[] = [
  {
    number: '01',
    icon: 'trash',
    title: 'Manajemen Limbah Domestik',
    description:
      'Pengumpulan dan pengangkutan rutin sampah domestik serta limbah industri tidak berbahaya (non-B3) dengan jadwal yang tepat waktu dan terukur.',
    targets: 'Kawasan industri, perkantoran, perumahan, dan perhotelan.',
    formOption: 'Limbah Domestik',
  },
  {
    number: '02',
    icon: 'recycle',
    title: 'Sirkulasi Material (Jual Beli Scrap)',
    description:
      'Perdagangan besar barang bekas, kertas, karton, dan sisa material produksi (scrap) untuk mengoptimalkan nilai ekonomi dan sirkulasi aset perusahaan Anda.',
    targets: 'Pabrik manufaktur, gudang logistik, dan galangan kapal.',
    formOption: 'Jual Beli Scrap',
  },
  {
    number: '03',
    icon: 'truck',
    title: 'Logistik & Angkutan Barang Umum',
    description:
      'Layanan angkutan bermotor untuk pengiriman barang industri dan bisnis yang aman, terintegrasi, serta didukung armada terawat.',
    targets: 'Perusahaan industri dan distributor di Batam.',
    formOption: 'Angkutan Barang',
  },
  {
    number: '04',
    icon: 'droplets',
    title: 'Sanitasi & Pengolahan Air Limbah',
    description:
      'Pengelolaan dan pengolahan air limbah domestik serta layanan tank cleaning yang ramah lingkungan dan memenuhi standar baku mutu.',
    targets: 'Fasilitas komersial, mess karyawan, dan kawasan industri.',
    formOption: 'Air Limbah / Tank Cleaning',
  },
];
