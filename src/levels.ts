import type { Level } from '@/types';

export const LEVELS: Level[] = [
  // FASE 1: Dasar Lalu Lintas & Pengenalan Sungai
  {
    id: '1-1', phase: 1, order: 1, title: 'Menyeberang Jalan Pertama',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [3], riverRows: [], rocks: [], logs: [],
    vehicles: [{ x: 1, y: 3, dir: 'RIGHT', type: 'car' }], maxSteps: 7,
    hint: 'Setiap 1 langkahmu, mobil maju 1 kotak. Gunakan perintah DIAM untuk menunggu mobil lewat!',
  },
  {
    id: '1-2', phase: 1, order: 2, title: 'Batu & Mobil Melintas',
    start: { x: 2, y: 5 }, goal: { x: 3, y: 0 }, roadRows: [3], riverRows: [],
    rocks: [{ x: 2, y: 4 }, { x: 3, y: 2 }], logs: [],
    vehicles: [{ x: 3, y: 3, dir: 'LEFT', type: 'truck' }], maxSteps: 9,
    hint: 'Hindari batu di depanmu dan perhatikan arah gerak truk dari kanan ke kiri.',
  },
  {
    id: '1-3', phase: 1, order: 3, title: 'Sungai Pertama & Kayu Apung',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [4], riverRows: [2], rocks: [],
    vehicles: [{ x: 1, y: 4, dir: 'RIGHT', type: 'car' }],
    logs: [
      { x: 4, y: 2, dir: 'RIGHT' },
      { x: 0, y: 2, dir: 'RIGHT' },
      { x: 1, y: 2, dir: 'RIGHT' },
    ],
    maxSteps: 8,
    hint: 'Jangan melompat ke air! Naiklah ke atas kayu yang mengapung—kayu akan membawamu bergeser mengikuti arus.',
  },
  {
    id: '1-4', phase: 1, order: 4, title: 'Ujian Fase 1: Konvoi & Kayu Sungai',
    start: { x: 2, y: 5 }, goal: { x: 3, y: 0 }, roadRows: [4], riverRows: [2],
    rocks: [{ x: 2, y: 3 }, { x: 2, y: 1 }],
    vehicles: [
      { x: 3, y: 4, dir: 'LEFT', type: 'truck' },
      { x: 4, y: 4, dir: 'LEFT', type: 'car' },
    ],
    logs: [{ x: 0, y: 2, dir: 'RIGHT' }, { x: 1, y: 2, dir: 'RIGHT' }],
    maxSteps: 10,
    hint: 'Tunggu iring-iringan kendaraan lewat, lalu naik kayu apung dan manfaatkan arusnya untuk menghindari batu di atas.',
  },
  // FASE 2: Arus Berlawanan & Misi Debugging
  {
    id: '2-1', phase: 2, order: 1, title: 'Simpang Dua Jalur Berlawanan',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [3, 2], riverRows: [],
    rocks: [{ x: 2, y: 4 }], logs: [],
    vehicles: [
      { x: 0, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 2, y: 3, dir: 'RIGHT', type: 'truck' },
      { x: 4, y: 2, dir: 'LEFT', type: 'car' },
      { x: 3, y: 2, dir: 'LEFT', type: 'truck' },
    ],
    maxSteps: 8,
    hint: 'Dua jalur padat dari arah berlawanan! Geser posisi di antara jalur untuk mencari celah kosong.',
  },
  {
    id: '2-2', phase: 2, order: 2, title: 'Arus Sungai & Batu Penghalang',
    start: { x: 1, y: 5 }, goal: { x: 4, y: 0 }, roadRows: [4], riverRows: [2],
    rocks: [{ x: 1, y: 3 }, { x: 2, y: 1 }, { x: 3, y: 1 }],
    vehicles: [{ x: 0, y: 4, dir: 'RIGHT', type: 'truck' }],
    logs: [{ x: 2, y: 2, dir: 'RIGHT' }, { x: 3, y: 2, dir: 'RIGHT' }],
    maxSteps: 10,
    hint: 'Batu menutup jalur kiri dan tengah di seberang sungai. Naiklah ke kayu dan biarkan arus membawamu ke sisi kanan!',
  },
  {
    id: '2-3', phase: 2, order: 3, title: 'Dua Sungai Berlawanan Arus',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [4], riverRows: [2, 1],
    rocks: [],
    vehicles: [
      { x: 1, y: 4, dir: 'RIGHT', type: 'car' },
      { x: 3, y: 4, dir: 'RIGHT', type: 'truck' },
    ],
    logs: [
      { x: 1, y: 2, dir: 'RIGHT' },
      { x: 2, y: 2, dir: 'RIGHT' },
      { x: 4, y: 1, dir: 'LEFT' },
      { x: 3, y: 1, dir: 'LEFT' },
    ],
    maxSteps: 9,
    hint: 'Setelah melewati jalan raya, kamu harus melompat dari kayu pertama (arus ke kanan) ke kayu kedua (arus ke kiri)!',
  },
  {
    id: '2-4', phase: 2, order: 4, title: 'Misi Debugging 1: Jebakan Sungai',
    start: { x: 2, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [4], riverRows: [2],
    rocks: [{ x: 1, y: 3 }, { x: 3, y: 3 }],
    vehicles: [{ x: 1, y: 4, dir: 'RIGHT', type: 'truck' }],
    logs: [{ x: 1, y: 2, dir: 'LEFT' }, { x: 0, y: 2, dir: 'LEFT' }],
    maxSteps: 8,
    initialCommands: ['MAJU', 'MAJU', 'MAJU', 'MAJU', 'MAJU'],
    hint: 'Algoritma bawaan membuat ayam tertabrak truk dan tercebur sungai! Jalankan dulu untuk melacak kesalahannya, lalu perbaiki.',
  },
  // FASE 3: Tantangan Master Algoritma Kelas 5
  {
    id: '3-1', phase: 3, order: 1, title: 'Jalan Padat & Sungai Deras',
    start: { x: 2, y: 5 }, goal: { x: 3, y: 0 }, roadRows: [4, 3], riverRows: [1],
    rocks: [{ x: 2, y: 2 }],
    vehicles: [
      { x: 0, y: 4, dir: 'RIGHT', type: 'car' },
      { x: 2, y: 4, dir: 'RIGHT', type: 'truck' },
      { x: 4, y: 3, dir: 'LEFT', type: 'car' },
      { x: 3, y: 3, dir: 'LEFT', type: 'truck' },
    ],
    logs: [{ x: 2, y: 1, dir: 'RIGHT' }, { x: 3, y: 1, dir: 'RIGHT' }],
    maxSteps: 11,
    hint: 'Lewati dua jalur kendaraan, hindari batu di pulau tengah, lalu tumpangi kayu apung sampai ke kolom bendera finis!',
  },
  {
    id: '3-2', phase: 3, order: 2, title: 'Pulau Transit & Dua Sungai',
    start: { x: 3, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [4], riverRows: [2, 1],
    rocks: [{ x: 2, y: 3 }, { x: 4, y: 3 }],
    vehicles: [
      { x: 2, y: 4, dir: 'LEFT', type: 'truck' },
      { x: 4, y: 4, dir: 'LEFT', type: 'car' },
    ],
    logs: [
      { x: 2, y: 2, dir: 'LEFT' },
      { x: 1, y: 2, dir: 'LEFT' },
      { x: 0, y: 1, dir: 'RIGHT' },
      { x: 1, y: 1, dir: 'RIGHT' },
    ],
    maxSteps: 9,
    hint: 'Hanya ada satu celah di antara dua batu pulau tengah. Masuklah tepat waktu sebelum melompat ke dua sungai berarus berlawanan.',
  },
  {
    id: '3-3', phase: 3, order: 3, title: 'Misi Debugging 2: Labirin Lalu Lintas & Sungai',
    start: { x: 4, y: 5 }, goal: { x: 2, y: 0 }, roadRows: [4, 3], riverRows: [1],
    rocks: [{ x: 3, y: 4 }, { x: 1, y: 2 }, { x: 3, y: 2 }],
    vehicles: [
      { x: 4, y: 4, dir: 'LEFT', type: 'truck' },
      { x: 2, y: 4, dir: 'LEFT', type: 'car' },
      { x: 4, y: 3, dir: 'RIGHT', type: 'car' },
      { x: 0, y: 3, dir: 'RIGHT', type: 'truck' },
    ],
    logs: [{ x: 1, y: 1, dir: 'LEFT' }, { x: 0, y: 1, dir: 'LEFT' }],
    maxSteps: 9,
    initialCommands: ['KIRI', 'MAJU', 'MAJU', 'MAJU', 'MAJU', 'MAJU'],
    hint: 'Kode awal langsung menabrak batu! Hapus dan susun ulang algoritma dari sisi kanan melewati dua jalur mobil dan sungai.',
  },
  {
    id: '3-4', phase: 3, order: 4, title: 'Ujian Akhir Master KKA',
    start: { x: 2, y: 5 }, goal: { x: 3, y: 0 }, roadRows: [4, 3], riverRows: [1],
    rocks: [{ x: 2, y: 2 }, { x: 4, y: 2 }],
    vehicles: [
      { x: 1, y: 4, dir: 'RIGHT', type: 'car' },
      { x: 2, y: 4, dir: 'RIGHT', type: 'truck' },
      { x: 4, y: 3, dir: 'LEFT', type: 'truck' },
      { x: 3, y: 3, dir: 'LEFT', type: 'car' },
    ],
    logs: [{ x: 2, y: 1, dir: 'RIGHT' }, { x: 3, y: 1, dir: 'RIGHT' }],
    maxSteps: 11,
    hint: 'Tantangan terakhir! Gabungkan zig-zag dua jalur kendaraan, celah batu sempit, dan perjalanan di atas kayu apung menuju finis.',
  },
];

export function getLevel(id: string): Level {
  const level = LEVELS.find(function (l) { return l.id === id; });
  if (!level) throw new Error('Level tidak ditemukan: ' + id);
  return level;
}
