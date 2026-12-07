import type { Level } from '@/types';

export const LEVELS: Level[] = [
  // FASE 1
  {
    id: '1-1', phase: 1, order: 1, title: 'Langkah Lurus Pertama',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [3], rocks: [], vehicles: [],
    maxSteps: 6,
    hint: 'Susun perintah MAJU untuk menyeberangi jalan kosong menuju bendera.',
  },
  {
    id: '1-2', phase: 1, order: 2, title: 'Menghindari Batu',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [],
    rocks: [{ x: 2, y: 3 }, { x: 2, y: 2 }], vehicles: [],
    maxSteps: 8,
    hint: 'Jalan lurus terhalang batu! Belok ke kiri atau kanan lalu kembali ke jalur tengah.',
  },
  {
    id: '1-3', phase: 1, order: 3, title: 'Mobil Pertama & Perintah Diam',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [3], rocks: [],
    vehicles: [{ x: 1, y: 3, dir: 'RIGHT', type: 'car' }],
    maxSteps: 7,
    hint: 'Setiap 1 langkahmu, mobil bergerak 1 kotak ke kanan. Gunakan perintah DIAM untuk menunggu mobil lewat!',
  },
  {
    id: '1-4', phase: 1, order: 4, title: 'Ujian Fase 1: Batu & Mobil',
    start: { x: 1, y: 5 }, goal: { x: 3, y: 0 }, roadRows: [3],
    rocks: [{ x: 1, y: 2 }, { x: 2, y: 2 }],
    vehicles: [{ x: 2, y: 3, dir: 'RIGHT', type: 'truck' }],
    maxSteps: 9,
    hint: 'Perhatikan posisi batu di baris atas dan arah gerak truk sebelum menyusun langkah.',
  },
  // FASE 2
  {
    id: '2-1', phase: 2, order: 1, title: 'Dua Jalur Berlawanan',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [3, 2], rocks: [],
    vehicles: [
      { x: 1, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 3, y: 2, dir: 'LEFT', type: 'car' },
    ],
    maxSteps: 8,
    hint: 'Dua mobil bergerak dari arah berlawanan. Cari waktu yang pas untuk melintas!',
  },
  {
    id: '2-2', phase: 2, order: 2, title: 'Pulau Tengah',
    start: { x: 1, y: 5 }, goal: { x: 3, y: 0 }, roadRows: [3, 1],
    rocks: [{ x: 1, y: 2 }],
    vehicles: [
      { x: 0, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 4, y: 1, dir: 'LEFT', type: 'truck' },
    ],
    maxSteps: 9,
    hint: 'Gunakan area rumput di tengah untuk mengatur ulang posisi sebelum menyeberangi jalur kedua.',
  },
  {
    id: '2-3', phase: 2, order: 3, title: 'Iring-Iringan Mobil',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [3, 2], rocks: [],
    vehicles: [
      { x: 1, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 2, y: 3, dir: 'RIGHT', type: 'truck' },
      { x: 4, y: 2, dir: 'LEFT', type: 'car' },
    ],
    maxSteps: 8,
    hint: 'Ada dua kendaraan beriringan di jalur pertama. Tunggu hingga keduanya lewat!',
  },
  {
    id: '2-4', phase: 2, order: 4, title: 'Misi Debugging: Perbaiki Kode!',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [3, 2],
    rocks: [{ x: 3, y: 2 }],
    vehicles: [
      { x: 0, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 2, y: 2, dir: 'LEFT', type: 'car' },
    ],
    maxSteps: 8,
    initialCommands: ['MAJU', 'MAJU', 'MAJU', 'MAJU', 'MAJU'],
    hint: 'Algoritma yang tersedia masih salah dan membuat ayam tertabrak! Coba jalankan dulu untuk melihat kesalahannya, lalu perbaiki.',
  },
  // FASE 3
  {
    id: '3-1', phase: 3, order: 1, title: 'Jalan Raya Tiga Jalur',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [3, 2, 1], rocks: [],
    vehicles: [
      { x: 1, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 4, y: 2, dir: 'LEFT', type: 'truck' },
      { x: 0, y: 1, dir: 'RIGHT', type: 'car' },
    ],
    maxSteps: 8,
    hint: 'Tiga jalur berturut-turut tanpa jeda! Hitung pergerakan ketiga kendaraan dengan teliti.',
  },
  {
    id: '3-2', phase: 3, order: 2, title: 'Zig-Zag Kemacetan',
    start: { x: 0, y: 5 }, goal: { x: 4, y: 0 }, roadRows: [3, 2],
    rocks: [{ x: 2, y: 4 }, { x: 2, y: 1 }],
    vehicles: [
      { x: 0, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 2, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 1, y: 2, dir: 'LEFT', type: 'truck' },
      { x: 3, y: 2, dir: 'LEFT', type: 'car' },
    ],
    maxSteps: 11,
    hint: 'Manfaatkan celah kosong antar mobil dan geser posisi ke samping jika perlu.',
  },
  {
    id: '3-3', phase: 3, order: 3, title: 'Labirin Tiga Jalur',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [3, 2, 1],
    rocks: [{ x: 1, y: 4 }, { x: 3, y: 4 }],
    vehicles: [
      { x: 2, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 1, y: 2, dir: 'LEFT', type: 'car' },
      { x: 3, y: 1, dir: 'RIGHT', type: 'truck' },
    ],
    maxSteps: 9,
    hint: 'Hanya menunggu di tempat tidak cukup untuk melewati jalur ketiga—coba bergeser ke samping di tengah jalan!',
  },
  {
    id: '3-4', phase: 3, order: 4, title: 'Ujian Akhir Master KKA',
    start: { x: 4, y: 5 }, goal: { x: 0, y: 0 }, roadRows: [3, 2],
    rocks: [{ x: 3, y: 4 }, { x: 1, y: 1 }],
    vehicles: [
      { x: 1, y: 3, dir: 'RIGHT', type: 'truck' },
      { x: 3, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 0, y: 2, dir: 'LEFT', type: 'car' },
      { x: 2, y: 2, dir: 'LEFT', type: 'truck' },
    ],
    maxSteps: 12,
    hint: 'Tantangan terakhir! Temukan rute teraman dari pojok kanan bawah menuju pojok kiri atas.',
  },
];

export function getLevel(id: string): Level {
  const level = LEVELS.find(function (l) { return l.id === id; });
  if (!level) throw new Error('Level tidak ditemukan: ' + id);
  return level;
}
