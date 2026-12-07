import { Check, Lock, Star } from 'lucide-react';
import { LEVELS } from '@/levels';
import { PHASES } from '@/types';
import type { Level } from '@/types';
import { sfx } from '@/lib/audio';

interface MapScreenProps {
  progress: Record<string, number>;
  freeMode: boolean;
  onOpenStage: (level: Level) => void;
}

const NODE_X = [12, 88, 12, 88];
const NODE_GAP = 110;
const NODE_TOP = 10;
const NODE_SIZE = 84;

function phaseSvgHeight(count: number) {
  return count * NODE_GAP + NODE_TOP + NODE_SIZE / 2 + 30;
}

export default function MapScreen({ progress, freeMode, onOpenStage }: MapScreenProps) {
  return (
    <div className="max-w-3xl mx-auto px-4 pb-16">
      <div className="text-center pt-8 pb-6">
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight">
          Petualangan Koding & AI
        </h1>
        <p className="text-lg text-slate-500 mt-2 font-medium">
          Kelas 5 SD — Belajar Algoritma Sambil Bermain
        </p>
      </div>

      {PHASES.map((phase) => {
        const phaseLevels = LEVELS.filter((l) => l.phase === phase.number);
        const done = phaseLevels.filter((l) => progress[l.id] != null).length;
        const height = phaseSvgHeight(phaseLevels.length);
        const pathPoints = phaseLevels.map((_, idx) => {
          const cx = NODE_X[idx];
          const cy = NODE_TOP + idx * NODE_GAP + NODE_SIZE / 2;
          return { cx, cy };
        });
        let d = '';
        pathPoints.forEach((p, i) => {
          if (i === 0) d += 'M ' + p.cx + ' ' + p.cy;
          else {
            const prev = pathPoints[i - 1];
            d += ' C ' + prev.cx + ' ' + (prev.cy + 45) + ', ' + p.cx + ' ' + (p.cy - 45) + ', ' + p.cx + ' ' + p.cy;
          }
        });

        return (
          <section key={phase.number} className="mb-4">
            <div className="bg-white rounded-2xl border-2 border-slate-200 border-b-4 shadow-sm px-5 py-4 flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-4">
                <div
                  className={
                    'w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-xl border-b-4 shrink-0 ' +
                    (phase.number === 1
                      ? 'bg-emerald-500 border-emerald-600'
                      : phase.number === 2
                        ? 'bg-sky-500 border-sky-600'
                        : 'bg-amber-500 border-amber-600')
                  }
                >
                  {phase.number}
                </div>
                <div>
                  <h2 className="font-black text-slate-800 text-lg md:text-xl leading-tight">{phase.title}</h2>
                  <p className="text-sm text-slate-500">{phase.subtitle}</p>
                </div>
              </div>
              <div
                className={
                  'shrink-0 text-sm font-bold rounded-full px-3 py-1.5 ' +
                  (done === 4 ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500')
                }
              >
                {done}/4 Selesai
              </div>
            </div>

            <div className="relative" style={{ height }}>
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox={'0 0 100 ' + height}
                preserveAspectRatio="none"
              >
                <path
                  d={d}
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="6"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  opacity="0.7"
                />
              </svg>
              {phaseLevels.map((level, idx) => {
                const stars = progress[level.id];
                const completed = stars != null;
                const unlocked = freeMode || idx === 0 || progress[phaseLevels[idx - 1].id] != null;
                const cx = NODE_X[idx];
                const cy = NODE_TOP + idx * NODE_GAP;
                return (
                  <button
                    key={level.id}
                    onClick={() => {
                      sfx.click();
                      onOpenStage(level);
                    }}
                    className="absolute flex items-center gap-4 group focus:outline-none"
                    style={{ left: cx + '%', top: cy, transform: 'translateX(-50%)' }}
                  >
                    <div
                      className={
                        'rounded-full border-b-8 flex flex-col items-center justify-center text-white shadow-lg transition-transform group-hover:scale-105 group-active:scale-95 ' +
                        (completed
                          ? 'bg-emerald-500 border-emerald-600'
                          : unlocked
                            ? 'bg-sky-500 border-sky-600'
                            : 'bg-slate-300 border-slate-400') +
                        ' ' +
                        (unlocked ? 'animate-bob' : '')
                      }
                      style={{ width: NODE_SIZE, height: NODE_SIZE }}
                    >
                      {completed ? (
                        <>
                          <Check className="w-7 h-7" strokeWidth={3.5} />
                          <div className="flex -mt-0.5">
                            {Array.from({ length: 3 }).map((_, s) => (
                              <Star
                                key={s}
                                className="w-3 h-3"
                                fill={s < (stars ?? 0) ? '#FDE047' : 'rgba(255,255,255,0.4)'}
                              />
                            ))}
                          </div>
                        </>
                      ) : unlocked ? (
                        <span className="text-center leading-none">
                          <span className="block text-[10px] font-bold opacity-80">Tahap</span>
                          <span className="block text-2xl font-black">{level.order}</span>
                        </span>
                      ) : (
                        <Lock className="w-7 h-7" />
                      )}
                    </div>
                    <div className="hidden md:block text-left max-w-[150px]">
                      <p className="font-bold text-slate-700 text-sm leading-tight">
                        Tahap {level.id.replace('-', '-')} — {level.title}
                      </p>
                      <p className="text-xs text-slate-400">{level.maxSteps} langkah maksimal</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
