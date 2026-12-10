export type FleetFeatureIcon = 'gauge' | 'container' | 'shield';

export interface FleetFeature {
  icon: FleetFeatureIcon;
  title: string;
  description: string;
}

export const fleet = {
  unitName: 'Truk Armroll Hidrolik BKR',
  imageAlt:
    'Ilustrasi truk armroll hidrolik hijau PT. Bukit Kabil Raya dengan kontainer bak tertutup',
  specs: [
    { label: 'Sistem Angkat', value: 'Hidrolik Grimonz' },
    { label: 'Standar Emisi', value: 'Euro 4' },
    { label: 'Tipe Bak', value: 'Kontainer Tertutup' },
  ],
  features: [
    {
      icon: 'gauge',
      title: 'Sistem Angkat Hidrolik (Grimonz)',
      description:
        'Mekanisme hidrolik tugas berat untuk efisiensi bongkar muat kontainer secara cepat dan aman.',
    },
    {
      icon: 'container',
      title: 'Kontainer Kapasitas Tinggi',
      description:
        'Desain bak tertutup dan kokoh guna mencegah ceceran dan menjaga keamanan material selama transit.',
    },
    {
      icon: 'shield',
      title: 'Kepatuhan Keamanan Jalan',
      description:
        'Armada modern standar Euro 4 lengkap dengan reflektor keselamatan dan bumper pelindung standar industri.',
    },
  ] satisfies FleetFeature[],
};
