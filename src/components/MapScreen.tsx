import { Lock, MapPin, Star, Trophy } from 'lucide-react';
import { LEVELS } from '@/levels';
import { PHASES } from '@/types';
import type { Level } from '@/types';
import { sfx } from '@/lib/audio';

interface MapScreenProps {
  progress: Record<string, number>;
  freeMode: boolean;
  onOpenStage: (level: Level) => void;
}

const NODE_X = [14, 86, 14, 86];
const NODE_GAP = 124;
const NODE_TOP = 18;
const NODE_SIZE = 80;

function phaseSvgHeight(count: number) {
  return count * NODE_GAP + NODE_TOP + NODE_SIZE / 2 + 26;
}

function phaseColors(phase: number) {
  if (phase === 1) return { badge: 'bg-emerald-500 border-emerald-700', tint: 'text-emerald-700', soft: 'bg-emerald-50 border-emerald-200' };
  if (phase === 2) return { badge: 'bg-sky-500 border-sky-700', tint: 'text-sky-700', soft: 'bg-sky-50 border-sky-200' };
  return { badge: 'bg-amber-500 border-amber-700', tint: 'text-amber-700', soft: 'bg-amber-50 border-amber-200' };
}

export default function MapScreen({ progress, freeMode, onOpenStage }: MapScreenProps) {
  const firstIncompleteId = LEVELS.find((level) => progress[level.id] == null)?.id;

  return (
    <main className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
      <div className="mx-auto max-w-3xl py-10 text-center sm:py-14">
        <div className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border-2 border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-black uppercase tracking-[0.16em] text-emerald-700 shadow-sm">
          <MapPin className="h-4 w-4" strokeWidth={3} />
          Peta Petualangan KKA
        </div>
        <h1 className="text-4xl font-black tracking-tight text-slate-800 sm:text-5xl">
          Petualangan Koding & AI
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-base font-medium leading-7 text-slate-500 sm:text-lg">
          Ikuti jalur berliku, susun algoritma, dan bantu ayam menyeberang sampai tujuan.
        </p>
      </div>

      <div className="space-y-10">
        {PHASES.map((phase) => {
          const phaseLevels = LEVELS.filter((level) => level.phase === phase.number);
          const colors = phaseColors(phase.number);
          const done = phaseLevels.filter((level) => progress[level.id] != null).length;
          const height = phaseSvgHeight(phaseLevels.length);
          const pathPoints = phaseLevels.map((_, idx) => ({
            cx: NODE_X[idx],
            cy: NODE_TOP + idx * NODE_GAP + NODE_SIZE / 2,
          }));
          let path = '';
          pathPoints.forEach((point, idx) => {
            if (idx === 0) {
              path = 'M ' + point.cx + ' ' + point.cy;
              return;
            }
            const previous = pathPoints[idx - 1];
            const bend = (point.cy - previous.cy) * 0.55;
            path += ' C ' + previous.cx + ' ' + (previous.cy + bend) + ', ' + point.cx + ' ' + (point.cy - bend) + ', ' + point.cx + ' ' + point.cy;
          });
          const completedPath = phaseLevels.length > 0 ? Math.min(1, done / phaseLevels.length) : 0;
          const filterId = 'map-path-shadow-' + phase.number;

          return (
            <section key={phase.number} aria-labelledby={'phase-' + phase.number}>
              <div className="mb-5 flex items-center justify-between gap-4 rounded-3xl border-2 border-slate-200 bg-white px-4 py-4 shadow-[0_5px_0_rgba(148,163,184,0.16)] sm:px-6">
                <div className="flex min-w-0 items-center gap-4">
                  <div className={'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-b-4 text-xl font-black text-white shadow-sm ' + colors.badge}>
                    {phase.number}
                  </div>
                  <div className="min-w-0 text-left">
                    <h2 id={'phase-' + phase.number} className="truncate text-base font-black leading-tight text-slate-800 sm:text-xl">
                      {phase.title}
                    </h2>
                    <p className="mt-1 hidden text-sm font-medium text-slate-500 sm:block">{phase.subtitle}</p>
                  </div>
                </div>
                <div className={'shrink-0 rounded-full border px-3 py-1.5 text-xs font-black sm:text-sm ' + (done === phaseLevels.length ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-slate-50 text-slate-500')}>
                  {done}/{phaseLevels.length} Selesai
                </div>
              </div>

              <div className="relative mx-auto max-w-4xl overflow-visible" style={{ height }}>
                <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox={'0 0 100 ' + height} preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="5" stdDeviation="2.5" floodColor="#64748B" floodOpacity="0.22" />
                    </filter>
                  </defs>
                  <path d={path} fill="none" stroke="#D8E1E8" strokeWidth="8" strokeLinecap="round" vectorEffect="non-scaling-stroke" filter={'url(#' + filterId + ')'} />
                  <path d={path} fill="none" stroke="#34D399" strokeWidth="8" strokeLinecap="round" strokeDasharray={completedPath + ' 1'} pathLength="1" vectorEffect="non-scaling-stroke" />
                  {pathPoints.map((point, idx) => (
                    <circle key={idx} cx={point.cx} cy={point.cy} r="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                  ))}
                </svg>

                {phaseLevels.map((level, idx) => {
                  const stars = progress[level.id];
                  const completed = stars != null;
                  const unlocked = freeMode || idx === 0 || progress[phaseLevels[idx - 1].id] != null;
                  const current = level.id === firstIncompleteId;
                  const side = idx % 2 === 0 ? 'left' : 'right';
                  const nodeClass = completed
                    ? 'border-emerald-700 bg-emerald-500 text-white'
                    : unlocked
                      ? colors.badge + ' text-white'
                      : 'border-slate-400 bg-slate-300 text-slate-500';
                  const labelClass = completed
                    ? 'border-emerald-200 bg-emerald-50'
                    : unlocked
                      ? 'border-slate-200 bg-white'
                      : 'border-slate-200 bg-slate-100';

                  return (
                    <button
                      key={level.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => {
                        sfx.click();
                        onOpenStage(level);
                      }}
                      aria-label={(unlocked ? 'Buka ' : 'Terkunci: ') + 'Tahap ' + level.id + ' ' + level.title}
                      className={
                        'group absolute z-10 flex w-[94%] max-w-[390px] items-center gap-3 rounded-3xl p-1 text-left transition-all duration-300 ease-out md:w-[46%] ' +
                        (side === 'left'
                          ? 'left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0'
                          : 'left-1/2 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-0 md:flex-row-reverse') +
                        (unlocked ? ' cursor-pointer hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-200 active:translate-y-0' : 'cursor-not-allowed opacity-80')
                      }
                      style={{ top: NODE_TOP + idx * NODE_GAP }}
                    >
                      <div className={'flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-[27px] border-b-[7px] shadow-[0_7px_0_rgba(15,23,42,0.16)] transition-transform duration-300 group-hover:scale-105 ' + nodeClass + (current ? ' animate-pulse' : '')}>
                        {completed ? (
                          <>
                            <Trophy className="h-7 w-7" strokeWidth={3} />
                            <span className="mt-0.5 flex gap-0.5" aria-label={(stars ?? 0) + ' bintang'}>
                              {Array.from({ length: 3 }).map((_, starIndex) => (
                                <Star key={starIndex} className="h-3.5 w-3.5" fill={starIndex < (stars ?? 0) ? '#FDE047' : 'rgba(255,255,255,0.38)'} strokeWidth={2.5} />
                              ))}
                            </span>
                          </>
                        ) : unlocked ? (
                          <>
                            <MapPin className="h-7 w-7" strokeWidth={3} />
                            <span className="mt-0.5 text-xs font-black">TAHAP {level.order}</span>
                          </>
                        ) : (
                          <Lock className="h-7 w-7" strokeWidth={3} />
                        )}
                      </div>
                      <span className={'min-w-0 flex-1 rounded-2xl border-2 px-3 py-2.5 shadow-sm transition-colors group-hover:border-emerald-300 ' + labelClass}>
                        <span className="block text-xs font-black uppercase tracking-wide text-slate-400">Tahap {level.id}</span>
                        <span className="mt-0.5 block text-sm font-black leading-tight text-slate-700 sm:text-base">{level.title}</span>
                        <span className="mt-1 block text-xs font-semibold text-slate-400">{level.maxSteps} langkah maksimal</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
