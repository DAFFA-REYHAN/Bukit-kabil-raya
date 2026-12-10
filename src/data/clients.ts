export interface Client {
  name: string;
  /** Path logo di /public/images/clients (SVG/PNG transparan). Kosongkan untuk menampilkan inisial. */
  logo?: string;
}

export const clients: Client[] = [
  { name: 'PT. Caterpillar Indonesia Batam' },
  { name: 'PT. Mencast Offshore and Marine' },
  { name: 'PT. SMOE Indonesia' },
  { name: 'PT. Austin Engineering Indonesia' },
  { name: 'Sumber Marine Shipyard' },
  { name: 'Oil States' },
  { name: 'JP Nelson' },
  { name: 'PT. Kabil Citranusa' },
  { name: 'PT. Duta Surya Makmur' },
  { name: 'PT. Dwi Damar Tirta' },
  { name: 'PT. Sekupang Makmur Abadi / Sekupang Logistics' },
  { name: 'PT. Sumber Baja Sejahtera' },
  { name: 'PT. Kertas Terpadu Batamindo' },
  { name: 'SPM' },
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
