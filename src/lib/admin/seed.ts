import type { Division, Documentation, Member, Research } from './contracts';

/** Seed konten contoh (berlabel contoh). TIDAK diklaim resmi. Tidak apply DB. */
export const SEED_NOTICE = 'Contoh / data contoh — bukan konten resmi.';
const now = '2026-12-05T00:00:00.000Z';

export const seedDivisions: Division[] = [
  { id: 'div-secretary', title: 'Secretary', description: 'Pengelolaan administrasi kelembagaan, persuratan resmi, dan dokumentasi tata kelola internal.', icon: 'pen', highlight: false, status: 'published', sortOrder: 10, createdAt: now, updatedAt: now },
  { id: 'div-treasurer', title: 'Treasurer', description: 'Manajemen perbendaharaan, anggaran operasional kegiatan, dan akuntabilitas keuangan organisasi.', icon: 'wallet', highlight: false, status: 'published', sortOrder: 20, createdAt: now, updatedAt: now },
  { id: 'div-strategy', title: 'Strategy', description: 'Penyusunan kurikulum kelas investasi terpadu, watchlist berkala, dan simulasi strategi portofolio.', icon: 'trend', highlight: true, status: 'published', sortOrder: 30, createdAt: now, updatedAt: now },
  { id: 'div-research', title: 'Research', description: 'Kajian valuasi fundamental emiten, laporan Equity Snapshot, serta panduan riset ilmiah pasar modal.', icon: 'search', highlight: false, status: 'published', sortOrder: 40, createdAt: now, updatedAt: now },
  { id: 'div-human-resource', title: 'Human Resource', description: 'Pelaksanaan rekrutmen terbuka, evaluasi performa, serta pengembangan kepemimpinan anggota.', icon: 'badge', highlight: false, status: 'published', sortOrder: 50, createdAt: now, updatedAt: now },
  { id: 'div-partnership', title: 'Partnership', description: 'Membangun relasi kemitraan strategis dengan IDX, sekuritas anggota bursa, dan sponsor.', icon: 'handshake', highlight: false, status: 'published', sortOrder: 60, createdAt: now, updatedAt: now },
  { id: 'div-event-organizer', title: 'Event Organizer', description: 'Perencanaan dan eksekusi seminar, workshop SPM, dan kompetisi pasar modal tingkat nasional.', icon: 'calendar', highlight: false, status: 'published', sortOrder: 70, createdAt: now, updatedAt: now },
  { id: 'div-media-communication', title: 'Media Communication', description: 'Produksi infografis edukasi, publikasi media sosial, dan penyampaian informasi kepada publik.', icon: 'message', highlight: false, status: 'published', sortOrder: 80, createdAt: now, updatedAt: now },
];

export const seedMembers: Member[] = [
  { id: 'mem-ketua-umum', name: 'Nama Ketua Umum', role: 'Ketua Umum', photoAssetId: null, status: 'published', sortOrder: 10, createdAt: now, updatedAt: now },
  { id: 'mem-wakil-ketua', name: 'Nama Wakil Ketua', role: 'Wakil Ketua', photoAssetId: null, status: 'published', sortOrder: 20, createdAt: now, updatedAt: now },
  { id: 'mem-sekretaris', name: 'Nama Sekretaris', role: 'Sekretaris', photoAssetId: null, status: 'published', sortOrder: 30, createdAt: now, updatedAt: now },
  { id: 'mem-bendahara', name: 'Nama Bendahara', role: 'Bendahara', photoAssetId: null, status: 'published', sortOrder: 40, createdAt: now, updatedAt: now },
];

export const seedResearch: Research[] = [
  { id: 'res-1', category: 'Equity Snapshot', date: '2026-10-28', title: 'Evaluasi Kinerja & Valuasi Fundamental Emiten Semen (IDX: SMGR)', description: 'Analisis efisiensi biaya operasional, utilisasi kapasitas produksi terintegrasi di Jawa Timur, serta rasio valuasi PBV dan PER industri.', author: 'Tim Divisi Riset', actionLabel: 'Baca Riset', linkUrl: null, fileAssetId: null, coverAssetId: null, status: 'published', sortOrder: 10, createdAt: now, updatedAt: now },
  { id: 'res-2', category: 'Modul Pemula', date: '2026-10-24', title: 'Mengenal Mekanisme Kliring KPEI dan Penyimpanan Aset KSEI', description: 'Panduan dasar untuk investor pemula mengenai alur penyelesaian transaksi bursa T+2, keamanan rekening SID, dan struktur SRO pasar modal.', author: 'Divisi Edukasi', actionLabel: 'Baca Modul', linkUrl: null, fileAssetId: null, coverAssetId: null, status: 'published', sortOrder: 20, createdAt: now, updatedAt: now },
  { id: 'res-3', category: 'Metodologi', date: '2026-10-19', title: 'Screening Saham Sektor Konsumer Berdasarkan ROE dan Operating Cashflow', description: 'Kriteria kuantitatif menyaring emiten Consumer Non-Cyclical berkinerja defensif dengan daya tahan harga dan struktur modal yang sehat.', author: 'FEB UISI Research', actionLabel: 'Unduh PDF', linkUrl: null, fileAssetId: null, coverAssetId: null, status: 'published', sortOrder: 30, createdAt: now, updatedAt: now },
];

/** Foto & Dokumentasi Kegiatan GIBEI — contoh dari kode terbaru. Section text statis. */
export const seedDocumentation: Documentation[] = [
  { id: 'doc-1', imageAssetId: null, imagePath: '/images/hero-community-v3.png', alt: 'Dokumentasi kegiatan komunitas GIBEI', caption: null, status: 'published', sortOrder: 10, createdAt: now, updatedAt: now },
  { id: 'doc-2', imageAssetId: null, imagePath: '/images/hero-learning-v2.png', alt: 'Dokumentasi pembelajaran literasi pasar modal GIBEI', caption: null, status: 'published', sortOrder: 20, createdAt: now, updatedAt: now },
];
