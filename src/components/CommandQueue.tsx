import { Trash2, X } from 'lucide-react';
import type { Command } from '@/types';
import { sfx } from '@/lib/audio';
import { COMMAND_META } from '@/components/commandMeta';

interface CommandQueueProps {
  commands: Command[];
  maxSteps: number;
  activeIndex: number | null;
  onRemove: (index: number) => void;
  onClear: () => void;
  disabled?: boolean;
}

export default function CommandQueue({ commands, maxSteps, activeIndex, onRemove, onClear, disabled }: CommandQueueProps) {
  const slots = [];
  for (let i = 0; i < maxSteps; i++) {
    const cmd = commands[i];
    const meta = cmd ? COMMAND_META[cmd] : null;
    const isActive = activeIndex === i;
    slots.push(
      <button
        key={i}
        disabled={!cmd || disabled}
        onClick={() => {
          sfx.pop();
          onRemove(i);
        }}
        title={cmd ? 'Klik untuk menghapus perintah ini' : 'Slot kosong'}
        className={
          'command-slot relative rounded-lg border-b-4 flex items-center justify-center gap-1 text-sm font-black transition-all ' +
          (meta
            ? meta.classes + (isActive ? ' ring-4 ring-yellow-400 scale-105 animate-pulse-ring' : '')
            : 'command-slot-empty bg-slate-100 border-slate-200 text-slate-400')
        }
      >
        <span className={'absolute top-0.5 left-1.5 text-[10px] ' + (cmd ? 'text-white/70' : 'text-slate-300')}>
          {i + 1}
        </span>
        {meta ? (
          <>
            <meta.icon className="w-5 h-5 mt-1" strokeWidth={3} />
            <span className="mt-1">{meta.label}</span>
          </>
        ) : (
          <span className="text-lg">.</span>
        )}
        {cmd && !disabled && (
          <X className="absolute top-0.5 right-0.5 w-3 h-3 text-white/60" />
        )}
      </button>
    );
  }

  return (
    <div className="command-deck">
      <div className="flex items-center justify-between mb-2">
        <h3 className="command-deck-title font-bold text-lg">ALGORITMA <span>({commands.length}/{maxSteps})</span></h3>
        <button
          onClick={() => { sfx.click(); onClear(); }}
          disabled={commands.length === 0 || disabled}
          className="command-clear flex items-center gap-1 text-sm font-bold rounded-lg px-3 py-1 hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          Hapus Semua
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {slots}
      </div>
    </div>
  );
}
