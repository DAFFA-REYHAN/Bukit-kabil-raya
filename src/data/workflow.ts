export type WorkflowIcon = 'clipboard' | 'package' | 'truck' | 'filecheck';

export interface WorkflowStep {
  number: string;
  icon: WorkflowIcon;
  title: string;
  description: string;
}

export const workflowSteps: WorkflowStep[] = [
  {
    number: '01',
    icon: 'clipboard',
    title: 'Survey & Konsultasi',
    description:
      'Tim kami meninjau volume limbah, akses armada di area pabrik atau gedung, dan menentukan jadwal pengangkutan paling efisien.',
  },
  {
    number: '02',
    icon: 'package',
    title: 'Penempatan Kontainer',
    description:
      'Kontainer bak tertutup siap pakai ditempatkan di titik pembuangan yang disepakati guna menjaga kebersihan lokasi Anda.',
  },
  {
    number: '03',
    icon: 'truck',
    title: 'Pengangkutan Terjadwal',
    description:
      'Armada armroll hidrolik kami melakukan penukaran dan pengangkutan kontainer secara tepat waktu, cepat, dan tanpa ceceran.',
  },
  {
    number: '04',
    icon: 'filecheck',
    title: 'Dokumentasi & Pelaporan',
    description:
      'Setiap ritase tercatat rapi beserta berita acara atau dokumen pendukung yang siap digunakan untuk keperluan audit internal.',
  },
];
