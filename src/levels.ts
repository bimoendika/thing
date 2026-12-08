import type { Level } from '@/types';

export const LEVELS: Level[] = [
  // FASE 1: Logika Urutan, Labirin & Waktu Tunggu
  {
    id: '1-1', phase: 1, order: 1, title: 'Zig-Zag Rintangan Awal',
    start: { x: 1, y: 5 }, goal: { x: 4, y: 0 }, roadRows: [],
    rocks: [{ x: 1, y: 4 }, { x: 2, y: 4 }, { x: 3, y: 2 }, { x: 4, y: 2 }],
    vehicles: [], maxSteps: 10,
    hint: 'Jalur lurus tertutup batu! Susun rute berbelok melewati celah kanan lalu ke kiri dengan langkah sehemat mungkin.',
  },
  {
    id: '1-2', phase: 1, order: 2, title: 'Jebakan Jalan Buntu',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [],
    rocks: [{ x: 2, y: 4 }, { x: 1, y: 2 }, { x: 3, y: 3 }, { x: 2, y: 2 }, { x: 3, y: 1 }],
    vehicles: [], maxSteps: 9,
    hint: 'Hati-hati! Jalur sebelah kiri adalah jalan buntu. Amati peta sampai garis finis sebelum memilih belokan pertama.',
  },
  {
    id: '1-3', phase: 1, order: 3, title: 'Perhitungan Waktu Melintas',
    start: { x: 3, y: 5 }, goal: { x: 1, y: 0 }, roadRows: [3],
    rocks: [{ x: 3, y: 4 }, { x: 1, y: 2 }],
    vehicles: [{ x: 0, y: 3, dir: 'RIGHT', type: 'car' }], maxSteps: 9,
    hint: 'Hindari batu di depanmu, lalu hitung posisi mobil sebelum menyeberangi jalan!',
  },
  {
    id: '1-4', phase: 1, order: 4, title: 'Ujian Fase 1: Konvoi & Batu',
    start: { x: 2, y: 5 }, goal: { x: 3, y: 0 }, roadRows: [3],
    rocks: [{ x: 2, y: 4 }, { x: 3, y: 2 }, { x: 4, y: 2 }],
    vehicles: [
      { x: 4, y: 3, dir: 'LEFT', type: 'truck' },
      { x: 3, y: 3, dir: 'LEFT', type: 'car' },
    ],
    maxSteps: 10,
    hint: 'Dua kendaraan melaju beriringan dari kanan. Kamu bisa menyelinap di belakangnya atau menunggu di sisi kiri.',
  },
  // FASE 2: Lalu Lintas Dua Arah & Debugging
  {
    id: '2-1', phase: 2, order: 1, title: 'Simpang Dua Arah',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [3, 2],
    rocks: [{ x: 2, y: 4 }],
    vehicles: [
      { x: 0, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 2, y: 3, dir: 'RIGHT', type: 'truck' },
      { x: 4, y: 2, dir: 'LEFT', type: 'car' },
      { x: 2, y: 2, dir: 'LEFT', type: 'truck' },
    ],
    maxSteps: 8,
    hint: 'Lalu lintas padat dari dua arah berlawanan! Geser posisi ke samping untuk mencari celah di kedua jalur.',
  },
  {
    id: '2-2', phase: 2, order: 2, title: 'Pulau Transit Berbatu',
    start: { x: 1, y: 5 }, goal: { x: 4, y: 0 }, roadRows: [4, 2],
    rocks: [{ x: 1, y: 3 }, { x: 3, y: 3 }, { x: 4, y: 3 }, { x: 1, y: 1 }],
    vehicles: [
      { x: 0, y: 4, dir: 'RIGHT', type: 'truck' },
      { x: 4, y: 2, dir: 'LEFT', type: 'car' },
      { x: 2, y: 2, dir: 'LEFT', type: 'truck' },
    ],
    maxSteps: 12,
    hint: 'Hanya ada satu celah aman di tengah pulau rumput. Berhentilah sejenak di sana untuk mengatur waktu menyeberang jalur kedua.',
  },
  {
    id: '2-3', phase: 2, order: 3, title: 'Gelombang Lalu Lintas Rapat',
    start: { x: 3, y: 5 }, goal: { x: 1, y: 0 }, roadRows: [3, 2],
    rocks: [{ x: 3, y: 4 }, { x: 2, y: 1 }],
    vehicles: [
      { x: 1, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 3, y: 3, dir: 'RIGHT', type: 'truck' },
      { x: 1, y: 2, dir: 'LEFT', type: 'car' },
      { x: 4, y: 2, dir: 'LEFT', type: 'truck' },
    ],
    maxSteps: 10,
    hint: 'Jangan diam di tengah jalan! Masuk ke jalur pertama lalu segera bergeser ke kanan sebelum menyeberang ke jalur kedua.',
  },
  {
    id: '2-4', phase: 2, order: 4, title: 'Misi Debugging 1: Kesalahan Timing',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [3, 2],
    rocks: [{ x: 1, y: 2 }, { x: 3, y: 2 }],
    vehicles: [
      { x: 1, y: 3, dir: 'RIGHT', type: 'truck' },
      { x: 3, y: 2, dir: 'LEFT', type: 'car' },
    ],
    maxSteps: 6,
    initialCommands: ['MAJU', 'MAJU', 'MAJU', 'MAJU', 'MAJU'],
    hint: 'Kode yang tersedia membuat ayam tertabrak truk! Jalankan dulu untuk melacak di langkah ke berapa kesalahannya, lalu perbaiki.',
  },
  // FASE 3: Tantangan Master Algoritma Kelas 5
  {
    id: '3-1', phase: 3, order: 1, title: 'Tiga Jalur Berirama',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [3, 2, 1],
    rocks: [{ x: 2, y: 4 }],
    vehicles: [
      { x: 0, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 2, y: 3, dir: 'RIGHT', type: 'truck' },
      { x: 4, y: 2, dir: 'LEFT', type: 'truck' },
      { x: 2, y: 2, dir: 'LEFT', type: 'car' },
      { x: 2, y: 1, dir: 'RIGHT', type: 'car' },
      { x: 4, y: 1, dir: 'RIGHT', type: 'truck' },
    ],
    maxSteps: 9,
    hint: 'Tiga jalur tanpa jeda! Kamu wajib bergeser ke kiri di jalur tengah agar lolos dari kendaraan di jalur ketiga.',
  },
  {
    id: '3-2', phase: 3, order: 2, title: 'Labirin Tiga Jalur',
    start: { x: 1, y: 5 }, goal: { x: 4, y: 0 }, roadRows: [3, 2, 1],
    rocks: [{ x: 2, y: 3 }, { x: 3, y: 2 }, { x: 2, y: 1 }],
    vehicles: [
      { x: 3, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 1, y: 2, dir: 'LEFT', type: 'truck' },
      { x: 0, y: 1, dir: 'RIGHT', type: 'car' },
    ],
    maxSteps: 8,
    hint: 'Ada batu penghalang di tengah jalan raya! Pilih sayap kiri atau sayap kanan dan melintas tanpa berhenti.',
  },
  {
    id: '3-3', phase: 3, order: 3, title: 'Misi Debugging 2: Jebakan Tiga Jalur',
    start: { x: 4, y: 5 }, goal: { x: 1, y: 0 }, roadRows: [3, 2, 1],
    rocks: [{ x: 3, y: 4 }, { x: 1, y: 3 }, { x: 3, y: 1 }],
    vehicles: [
      { x: 4, y: 3, dir: 'LEFT', type: 'truck' },
      { x: 2, y: 3, dir: 'LEFT', type: 'car' },
      { x: 0, y: 2, dir: 'RIGHT', type: 'car' },
      { x: 2, y: 2, dir: 'RIGHT', type: 'truck' },
      { x: 1, y: 1, dir: 'LEFT', type: 'car' },
    ],
    maxSteps: 8,
    initialCommands: ['KIRI', 'MAJU', 'MAJU', 'MAJU', 'MAJU', 'KIRI', 'MAJU'],
    hint: 'Algoritma bawaan salah arah sejak langkah pertama! Hapus dan susun ulang rute tercepat dari sisi kanan.',
  },
  {
    id: '3-4', phase: 3, order: 4, title: 'Ujian Akhir Master Algoritma',
    start: { x: 2, y: 5 }, goal: { x: 3, y: 0 }, roadRows: [4, 3, 2],
    rocks: [{ x: 2, y: 1 }, { x: 3, y: 1 }],
    vehicles: [
      { x: 1, y: 4, dir: 'RIGHT', type: 'car' },
      { x: 3, y: 4, dir: 'RIGHT', type: 'truck' },
      { x: 4, y: 3, dir: 'LEFT', type: 'truck' },
      { x: 2, y: 3, dir: 'LEFT', type: 'car' },
      { x: 0, y: 2, dir: 'RIGHT', type: 'car' },
      { x: 3, y: 2, dir: 'RIGHT', type: 'truck' },
    ],
    maxSteps: 12,
    hint: 'Tantangan puncak! Gabungkan gerakan zig-zag, perintah DIAM di jalur ketiga, lalu memutar lewat sisi kanan untuk mencapai bendera.',
  },
];

export function getLevel(id: string): Level {
  const level = LEVELS.find(function (l) { return l.id === id; });
  if (!level) throw new Error('Level tidak ditemukan: ' + id);
  return level;
}
