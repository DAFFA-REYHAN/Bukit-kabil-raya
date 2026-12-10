export interface Client {
  name: string;
  /** Path logo di /public/images/clients (SVG/PNG transparan). Kosongkan untuk menampilkan inisial. */
  logo?: string;
}

export const clients: Client[] = [
  { name: 'PT. Caterpillar Indonesia Batam', logo: '/images/clients/caterpillar.png' },
  { name: 'PT. Mencast Offshore and Marine', logo: '/images/clients/mencast.jpg' },
  { name: 'PT. SMOE Indonesia', logo: '/images/clients/smoe.jpg' },
  { name: 'PT. Austin Engineering Indonesia', logo: '/images/clients/austin.png' },
  { name: 'Sumber Marine Shipyard', logo: '/images/clients/sumbermarine.png' },
  { name: 'Oil States', logo: '/images/clients/oilstates.png' },
  { name: 'JP Nelson', logo: '/images/clients/jpnelson.png' },
  { name: 'PT. Kabil Citranusa', logo: '/images/clients/kabilcitranusa.jpg' },
  { name: 'PT. Duta Surya Makmur', logo: '/images/clients/dutasuryamakmur.jpg' },
  { name: 'PT. Dwi Damar Tirta', logo: '/images/clients/ddt.png' },
  {
    name: 'PT. Sekupang Makmur Abadi / Sekupang Logistics',
    logo: '/images/clients/sekupanglogistics.png',
  },
  { name: 'PT. Sumber Baja Sejahtera', logo: '/images/clients/sumberbajasejahtera.png' },
  { name: 'PT. Kertas Terpadu Batamindo' },
  { name: 'SPM', logo: '/images/clients/spm.png' },
];

/** Inisial untuk placeholder logo, mengabaikan awalan "PT." */
export function clientInitials(name: string): string {
  return name
    .replace(/^PT\.?\s*/i, '')
    .split(/[\s/]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');
}
