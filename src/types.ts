export type Command = 'MAJU' | 'KIRI' | 'KANAN' | 'DIAM';

export type Dir = 'RIGHT' | 'LEFT';

export interface Pos {
  x: number;
  y: number;
}

export interface Vehicle {
  x: number;
  y: number;
  dir: Dir;
  type: 'car' | 'truck';
}

export interface Log {
  x: number;
  y: number;
  dir: Dir;
}

export interface Level {
  id: string;
  phase: number;
  order: number;
  title: string;
  start: Pos;
  goal: Pos;
  roadRows: number[];
  riverRows?: number[];
  rocks: Pos[];
  vehicles: Vehicle[];
  logs?: Log[];
  maxSteps: number;
  initialCommands?: Command[];
  hint: string;
}

export interface Phase {
  number: number;
  title: string;
  subtitle: string;
}

export const PHASES: Phase[] = [
  {
    number: 1,
    title: 'Fase 1: Dasar Urutan & Rintangan',
    subtitle: 'Mengenal langkah berurutan, batu penghalang, dan perintah diam',
  },
  {
    number: 2,
    title: 'Fase 2: Dua Jalur & Lalu Lintas',
    subtitle: 'Menghitung pergerakan kendaraan dua arah dan memperbaiki kode/debugging',
  },
  {
    number: 3,
    title: 'Fase 3: Tantangan Master Algoritma',
    subtitle: 'Navigasi tiga jalur padat dan rintangan kompleks',
  },
];
