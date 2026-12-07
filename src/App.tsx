import { useCallback, useEffect, useState } from 'react';
import { Volume2, VolumeX, GraduationCap } from 'lucide-react';
import type { Level } from '@/types';
import { LEVELS } from '@/levels';
import { loadProgress, saveStageProgress } from '@/lib/progress';
import { setMuted as setAudioMuted, sfx } from '@/lib/audio';
import MapScreen from '@/components/MapScreen';
import GameplayView from '@/components/GameplayView';

function Toggle({
  enabled,
  onChange,
  label,
}: {
  enabled: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      onClick={() => {
        sfx.click();
        onChange(!enabled);
      }}
      className="flex items-center gap-2 font-bold text-slate-600 text-sm"
    >
      <span
        className={
          'relative inline-block w-11 h-6 rounded-full transition-colors ' +
          (enabled ? 'bg-emerald-500' : 'bg-slate-300')
        }
      >
        <span
          className={
            'absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ' +
            (enabled ? 'translate-x-5' : '')
          }
        />
      </span>
      {label}
    </button>
  );
}

export default function App() {
  const [activeLevelId, setActiveLevelId] = useState<string | null>(null);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [freeMode, setFreeMode] = useState(true);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    void loadProgress().then(setProgress);
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      setAudioMuted(!m);
      return !m;
    });
  }, []);

  const handleComplete = useCallback((levelId: string) => {
    sfx.fanfare();
    setProgress((prev) => {
      const stars = Math.max(prev[levelId] ?? 0, 3);
      void saveStageProgress(levelId, stars);
      return { ...prev, [levelId]: stars };
    });
  }, []);

  const handleNextStage = useCallback(() => {
    if (!activeLevelId) return;
    const idx = LEVELS.findIndex((l) => l.id === activeLevelId);
    const next = LEVELS[idx + 1];
    if (next) {
      setActiveLevelId(next.id);
    } else {
      setActiveLevelId(null);
    }
  }, [activeLevelId]);

  const activeLevel: Level | null = activeLevelId
    ? LEVELS.find((l) => l.id === activeLevelId) ?? null
    : null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b-2 border-slate-200">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <button
            onClick={() => { sfx.click(); setActiveLevelId(null); }}
            className="flex items-center gap-2 font-black text-lg text-slate-800"
          >
            <span className="w-9 h-9 rounded-xl bg-emerald-500 border-b-4 border-emerald-600 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </span>
            KKA Kelas 5
          </button>
          <div className="flex items-center gap-4">
            <Toggle enabled={freeMode} onChange={setFreeMode} label="Mode Bebas Guru" />
            <button
              onClick={toggleMute}
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
              title={muted ? 'Nyalakan suara' : 'Matikan suara'}
            >
              {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {activeLevel ? (
        <GameplayView
          key={activeLevel.id}
          levelId={activeLevel.id}
          stars={progress[activeLevel.id]}
          muted={muted}
          onToggleMute={toggleMute}
          onBack={() => setActiveLevelId(null)}
          onComplete={handleComplete}
          onNextStage={handleNextStage}
        />
      ) : (
        <MapScreen
          progress={progress}
          freeMode={freeMode}
          onOpenStage={(level) => setActiveLevelId(level.id)}
        />
      )}
    </div>
  );
}
