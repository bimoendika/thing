import { ArrowUp, ArrowLeft, ArrowRight, Pause } from 'lucide-react';
import type { Command } from '@/types';

export const COMMAND_META: Record<Command, { label: string; icon: typeof ArrowUp; classes: string }> = {
  MAJU: { label: 'MAJU', icon: ArrowUp, classes: 'bg-emerald-500 border-emerald-600 hover:bg-emerald-400 text-white' },
  KIRI: { label: 'KIRI', icon: ArrowLeft, classes: 'bg-sky-500 border-sky-600 hover:bg-sky-400 text-white' },
  KANAN: { label: 'KANAN', icon: ArrowRight, classes: 'bg-sky-500 border-sky-600 hover:bg-sky-400 text-white' },
  DIAM: { label: 'DIAM', icon: Pause, classes: 'bg-amber-500 border-amber-600 hover:bg-amber-400 text-white' },
};
