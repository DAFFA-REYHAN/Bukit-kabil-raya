# Website Company Profile — PT. Bukit Kabil Raya (BKR)

Landing page company profile PT. Bukit Kabil Raya: pengangkut & pengelola sampah domestik (non-B3), jual beli scrap, logistik barang umum, dan pengolahan air limbah domestik di Batam.

**Stack:** Astro + TypeScript (strict) · Tailwind CSS v4 · Lucide Icons · Prettier · `@astrojs/sitemap`

## Menjalankan proyek

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # output statis ke ./dist
npm run preview
npm run check      # astro check (TypeScript)
npm run format     # Prettier
```

## Struktur

```
src/
├── assets/images/        # Gambar yang dioptimasi oleh <Image /> Astro
├── components/
│   ├── common/           # Button, Badge, SectionHeader, Logo
│   ├── layout/           # Navbar, Footer, FloatingWhatsApp
│   └── sections/         # Hero, TrustBar, Services, Fleet, Legality, Clients, About, ContactRFQ
├── data/                 # Single source of truth untuk seluruh konten
│   ├── company.ts        # Kontak, highlight, legalitas, direksi, menu
│   ├── services.ts       # 4 layanan inti
│   ├── fleet.ts          # Spesifikasi armada
│   └── clients.ts        # Daftar klien & path logo
├── layouts/BaseLayout.astro
├── pages/index.astro
└── styles/global.css     # Design tokens BKR (bkr-navy, bkr-emerald, bkr-lime, …)
```

Seluruh teks, nomor izin, kontak, dan daftar klien diubah di `src/data/*.ts` — tidak perlu menyentuh komponen.

## Yang perlu dilengkapi sebelum tayang

- [ ] **Foto armada asli** — ganti ilustrasi `src/assets/images/truck-armroll.svg` dengan foto WebP (< 150 KB) dan perbarui import di `Hero.astro` & `Fleet.astro`.
- [ ] **Logo klien** — simpan di `public/images/clients/` lalu isi properti `logo` di `src/data/clients.ts` (tanpa logo, ditampilkan inisial).
- [ ] **Pratinjau dokumen legalitas ber-watermark** — simpan di `public/images/permits/` lalu isi `previewImage` di `legalDocuments` (`src/data/company.ts`).
- [ ] **PDF Company Profile** — simpan di `public/docs/Company-Profile-PT-Bukit-Kabil-Raya-2026.pdf`.
- [ ] **Nomor WhatsApp** — pastikan `company.whatsapp` di `src/data/company.ts` adalah nomor yang aktif di WhatsApp.
- [ ] **Domain** — ubah `site` di `astro.config.mjs`.
- [ ] **Email domain resmi** — ganti `company.email`.
- [ ] **Salinan RFQ ke email (opsional)** — salin `.env.example` ke `.env` dan isi `PUBLIC_WEB3FORMS_KEY` (juga di environment variable Cloudflare Pages / Vercel).

## Deployment

Cloudflare Pages atau Vercel: hubungkan repository, build command `npm run build`, output directory `dist`.
