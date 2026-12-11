import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Play, RotateCcw, Lightbulb, Trophy, Volume2, VolumeX, X } from 'lucide-react';
import type { Command, Dir, Level, Log, Pos, Vehicle } from '@/types';
import { getLevel } from '@/levels';
import { sfx } from '@/lib/audio';
import GameBoard from '@/components/GameBoard';
import CommandQueue from '@/components/CommandQueue';
import { COMMAND_META } from '@/components/commandMeta';
import { Chicken, LogSprite, VehicleSprite } from '@/components/Entities';

const ANIM_MS = 550;

function waitForAnimation(durationMs: number, isCancelled: () => boolean): Promise<void> {
  return new Promise((resolve) => {
    let elapsedMs = 0;
    let previousTime = performance.now();

    const frame = (currentTime: number) => {
      const rawDeltaSeconds = (currentTime - previousTime) / 1000;
      const deltaSeconds = Math.min(rawDeltaSeconds, 0.05);
      elapsedMs += deltaSeconds * 1000;
      previousTime = currentTime;

      if (isCancelled() || elapsedMs >= durationMs) {
        resolve();
        return;
      }

      requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  });
}

interface GameplayViewProps {
  levelId: string;
  stars: number | undefined;
  muted: boolean;
  onToggleMute: () => void;
  onBack: () => void;
  onComplete: (levelId: string) => void;
  onNextStage: () => void;
}

type RunState =
  | { kind: 'idle' }
  | { kind: 'running' }
  | { kind: 'error'; message: string }
  | { kind: 'incomplete' }
  | { kind: 'win'; stepsUsed: number };

export default function GameplayView({ levelId, stars, muted, onToggleMute, onBack, onComplete, onNextStage }: GameplayViewProps) {
  const level: Level = getLevel(levelId);
  const [commands, setCommands] = useState<Command[]>(level.initialCommands ?? []);
  const [playerPos, setPlayerPos] = useState<Pos>(level.start);
  const [vehicles, setVehicles] = useState<Vehicle[]>(level.vehicles.map((v) => ({ ...v })));
  const [logs, setLogs] = useState<Log[]>(() => (level.logs ?? []).map((l) => ({ ...l })));
  const [runState, setRunState] = useState<RunState>({ kind: 'idle' });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [shake, setShake] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const cancelRef = useRef(false);
  const queueRef = useRef<Command[]>(commands);

  useEffect(() => {
    queueRef.current = commands;
  }, [commands]);

  useEffect(() => {
    if (runState.kind === 'win') onComplete(level.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runState.kind]);

  const resetPositions = useCallback(() => {
    cancelRef.current = true;
    setPlayerPos(level.start);
    setVehicles(level.vehicles.map((v) => ({ ...v })));
    setLogs((level.logs ?? []).map((l) => ({ ...l })));
    setActiveIndex(null);
    setRunState({ kind: 'idle' });
    setShake(false);
  }, [level]);

  const addCommand = (cmd: Command) => {
    if (runState.kind === 'running') return;
    setCommands((prev) => {
      if (prev.length >= level.maxSteps) return prev;
      return [...prev, cmd];
    });
    setRunState({ kind: 'idle' });
  };

  const removeCommand = (index: number) => {
    if (runState.kind === 'running') return;
    setCommands((prev) => prev.filter((_, i) => i !== index));
    setRunState({ kind: 'idle' });
  };

  const clearCommands = () => {
    if (runState.kind === 'running') return;
    setCommands([]);
    setRunState({ kind: 'idle' });
  };

  const run = async () => {
    if (runState.kind === 'running' || commands.length === 0) return;
    cancelRef.current = false;

    // reset to initial positions before running
    let player: Pos = { ...level.start };
    let cars: Vehicle[] = level.vehicles.map((v) => ({ ...v }));
    let woods: Log[] = (level.logs ?? []).map((l) => ({ ...l }));
    setPlayerPos(player);
    setVehicles(cars);
    setLogs(woods);
    setRunState({ kind: 'running' });

    const queue = [...queueRef.current];
    let stepsUsed = 0;

    for (let i = 0; i < queue.length; i++) {
      if (cancelRef.current) return;
      const cmd = queue[i];
      setActiveIndex(i);
      stepsUsed = i + 1;

      // Sub-step A: player move
      const next: Pos = { ...player };
      if (cmd === 'MAJU') next.y -= 1;
      else if (cmd === 'KIRI') next.x -= 1;
      else if (cmd === 'KANAN') next.x += 1;
      // DIAM: no movement

      if (next.x < 0 || next.x > 4 || next.y < 0 || next.y > 5) {
        sfx.bump(); setShake(true); setTimeout(() => setShake(false), 500);
        setRunState({ kind: 'error', message: 'Keluar dari jalur!' });
        return;
      }
      if (level.rocks.some((r) => r.x === next.x && r.y === next.y)) {
        sfx.bump(); setShake(true); setTimeout(() => setShake(false), 500);
        setRunState({ kind: 'error', message: 'Tersangkut batu penghalang!' });
        return;
      }
      if (cars.some((v) => v.x === next.x && v.y === next.y)) {
        sfx.bump(); setShake(true); setTimeout(() => setShake(false), 500);
        setPlayerPos(next);
        setRunState({ kind: 'error', message: 'Menabrak kendaraan!' });
        return;
      }

      player = next;
      setPlayerPos(player);
      sfx.step();

      // Riding a log: capture the direction of the log under the player.
      const riverRows = level.riverRows ?? [];
      const logUnderPlayer = woods.find((l) => l.x === player.x && l.y === player.y);
      const ridingLogDir: Dir | null = riverRows.includes(player.y) && logUnderPlayer ? logUnderPlayer.dir : null;

      // Sub-step B: vehicles and logs shift simultaneously, wrap on 5 columns
      cars = cars.map((v) => ({
        ...v,
        x: v.dir === 'RIGHT' ? (v.x + 1) % 5 : (v.x - 1 + 5) % 5,
      }));
      woods = woods.map((l) => ({
        ...l,
        x: l.dir === 'RIGHT' ? (l.x + 1) % 5 : (l.x - 1 + 5) % 5,
      }));
      if (ridingLogDir !== null) {
        const carried: Pos = { x: player.x + (ridingLogDir === 'RIGHT' ? 1 : -1), y: player.y };
        if (carried.x < 0 || carried.x > 4) {
          sfx.bump(); setShake(true); setTimeout(() => setShake(false), 500);
          setRunState({ kind: 'error', message: 'Terbawa arus sungai keluar jalur!' });
          return;
        }
        player = carried;
      }
      setVehicles(cars);
      setLogs(woods);
      setPlayerPos(player);

      await waitForAnimation(ANIM_MS, () => cancelRef.current);
      if (cancelRef.current) return;

      // Sub-step C: collision, drowning & win check
      if (cars.some((v) => v.x === player.x && v.y === player.y)) {
        sfx.bump(); setShake(true); setTimeout(() => setShake(false), 500);
        setRunState({ kind: 'error', message: 'Tertabrak kendaraan yang melintas!' });
        return;
      }
      if (riverRows.includes(player.y) && !woods.some((l) => l.x === player.x && l.y === player.y)) {
        sfx.bump(); setShake(true); setTimeout(() => setShake(false), 500);
        setRunState({ kind: 'error', message: 'Byur! Ayam tenggelam di sungai!' });
        return;
      }
      if (player.x === level.goal.x && player.y === level.goal.y) {
        setActiveIndex(null);
        setRunState({ kind: 'win', stepsUsed });
        return;
      }
    }

    setActiveIndex(null);
    setRunState({ kind: 'incomplete' });
  };

  const isRunning = runState.kind === 'running';
  const stepsUsedCount = commands.length;

  return (
    <div className="gameplay-screen max-w-6xl mx-auto px-4 pb-12">
      <div className="flex items-center justify-between py-4 gap-3">
        <button
          onClick={() => { sfx.click(); onBack(); }}
          className="game-back-button flex items-center gap-2 rounded-xl px-4 py-2 font-bold hover:bg-white/20 active:translate-y-[2px] transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali ke Peta
        </button>
        <button
          onClick={() => { onToggleMute(); }}
          className="game-icon-button rounded-xl p-2.5 hover:bg-white/20 active:translate-y-[2px] transition-all"
          title={muted ? 'Nyalakan suara' : 'Matikan suara'}
        >
          {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>

      <div className="gameplay-layout grid md:grid-cols-[auto_1fr] gap-6 items-start justify-center">
        {/* LEFT: Board */}
        <div className="game-board-column flex flex-col items-center gap-3">
          <div className="text-center">
            <p className="stage-chip text-xs font-black uppercase tracking-wider">TAHAP {level.id}</p>
            <h2 className="game-stage-title text-2xl font-black">{level.title}</h2>
            <p className="stage-status">{stars ? '★ Tahap selesai' : 'Bawa ayam ke area finis'}</p>
          </div>
          <div className="game-board-stage relative">
            <GameBoard
              level={level}
              shake={shake}
              goalReached={runState.kind === 'win'}
            />
            {/* Stable tokens move between grid centers with CSS interpolation. */}
            <div className="game-entity-layer absolute pointer-events-none" style={{ inset: '14px 10px 34px' }}>
              {logs.map((log, index) => (
                <div
                  key={'log-' + index}
                  className="entity-token entity-token-log"
                  style={{
                    left: ((log.x + 0.5) * 20) + '%',
                    top: ((log.y + 0.5) * (100 / 6)) + '%',
                  }}
                >
                  <LogSprite dir={log.dir} />
                </div>
              ))}
              {vehicles.map((vehicle, index) => (
                <div
                  key={'vehicle-' + index}
                  className="entity-token entity-token-vehicle"
                  style={{
                    left: ((vehicle.x + 0.5) * 20) + '%',
                    top: ((vehicle.y + 0.5) * (100 / 6)) + '%',
                  }}
                >
                  <VehicleSprite dir={vehicle.dir} type={vehicle.type} />
                </div>
              ))}
              <div
                className="entity-token entity-token-player"
                style={{
                  left: ((playerPos.x + 0.5) * 20) + '%',
                  top: ((playerPos.y + 0.5) * (100 / 6)) + '%',
                }}
              >
                <Chicken className={'w-full h-full drop-shadow ' + (isRunning ? 'animate-hop' : '')} />
              </div>
              {runState.kind === 'win' && (
                <div
                  className="goal-pulse absolute"
                  style={{
                    left: ((level.goal.x + 0.5) * 20) + '%',
                    top: ((level.goal.y + 0.5) * (100 / 6)) + '%',
                  }}
                />
              )}
            </div>
          </div>
          {/* Directional arrows on edges */}
          <div className="flex justify-between w-full px-2 -mt-2">
            <span className="text-[10px] font-black text-slate-400 flex items-center gap-1">
              {level.roadRows.length > 0 ? '◀ Arah Mobil KIRI' : ''}
            </span>
            <span className="text-[10px] font-black text-slate-400 flex items-center gap-1">
              {level.roadRows.length > 0 ? 'Arah Mobil KANAN ▶' : ''}
            </span>
          </div>
        </div>

        {/* RIGHT: Algorithm panel */}
        <div className="algorithm-panel rounded-2xl p-5 shadow-sm w-full max-w-xl mx-auto">
          <div className="mission-card rounded-xl p-3 mb-4">
            <p className="text-sm">
              <span className="font-black">MISI:</span> Susun algoritma untuk membawa ayam ke bendera finis!
            </p>
            <p className="text-sm mt-1 font-medium">
              Langkah: {stepsUsedCount} / {level.maxSteps}
            </p>
          </div>

          <CommandQueue
            commands={commands}
            maxSteps={level.maxSteps}
            activeIndex={activeIndex}
            onRemove={removeCommand}
            onClear={clearCommands}
            disabled={isRunning}
          />

          {/* Palette */}
          <div className="command-palette grid grid-cols-4 gap-3 mt-5">
            {(['MAJU', 'KIRI', 'KANAN', 'DIAM'] as Command[]).map((cmd) => {
              const meta = COMMAND_META[cmd];
              const full = commands.length >= level.maxSteps;
              return (
                <button
                  key={cmd}
                  onClick={() => { sfx.pop(); addCommand(cmd); }}
                  disabled={full || isRunning}
                  className={
                    'rounded-xl border-b-4 py-4 flex flex-col items-center gap-1 font-black text-white text-lg shadow-md transition-all hover:brightness-110 active:translate-y-[2px] active:border-b-2 disabled:opacity-40 disabled:cursor-not-allowed ' +
                    meta.classes
                  }
                >
                  <meta.icon className="w-7 h-7" strokeWidth={3} />
                  {meta.label}
                </button>
              );
            })}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 mt-5">
            <button
              onClick={() => { sfx.click(); void run(); }}
              disabled={isRunning || commands.length === 0}
              className="game-run-button flex-1 flex items-center justify-center gap-2 rounded-xl py-4 text-white font-black text-xl shadow-lg hover:brightness-110 active:translate-y-[2px] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Play className="w-6 h-6" fill="currentColor" />
              Jalankan Algoritma
            </button>
            <button
              onClick={() => { sfx.click(); resetPositions(); }}
              disabled={isRunning}
              className="game-reset-button flex items-center justify-center gap-2 rounded-xl px-5 py-4 font-black hover:brightness-110 active:translate-y-[2px] transition-all disabled:opacity-40"
            >
              <RotateCcw className="w-5 h-5" />
              Reset
            </button>
          </div>

          {/* Hint */}
          <button
            onClick={() => { sfx.click(); setShowHint((s) => !s); }}
            className="game-hint-button mt-4 flex items-center gap-2 font-bold text-sm hover:underline"
          >
            <Lightbulb className="w-4 h-4" />
            {showHint ? 'Sembunyikan petunjuk' : 'Butuh petunjuk?'}
          </button>
          {showHint && (
            <p className="game-hint-card mt-2 rounded-xl p-3 text-sm font-medium animate-fade-in">
              {level.hint}
            </p>
          )}

          {/* Feedback banner */}
          {runState.kind === 'error' && (
            <div className="game-feedback game-feedback-error mt-4 rounded-xl p-3 font-bold animate-fade-in">
              {runState.message} Tekan Reset lalu perbaiki algoritma!
            </div>
          )}
          {runState.kind === 'incomplete' && (
            <div className="game-feedback game-feedback-warn mt-4 rounded-xl p-3 font-bold animate-fade-in">
              Belum sampai di bendera finis! Tambahkan atau perbaiki langkahmu.
            </div>
          )}
        </div>
      </div>

      {/* Win modal */}
      {runState.kind === 'win' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 opacity-100 transition-opacity duration-300 ease-out"
          onClick={onBack}
          role="presentation"
        >
          <div
            className="relative w-full max-w-md rounded-[2rem] border-4 border-[#173b47] border-b-[10px] bg-[#f8fffb] p-6 text-center shadow-2xl animate-pop-in sm:p-8"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="win-modal-title"
          >
            <button
              type="button"
              aria-label="Kembali ke peta"
              onClick={onBack}
              className="absolute right-3 top-3 rounded-full border-2 border-[#173b47] bg-[#e5f0ed] p-2 text-[#173b47] shadow-[0_3px_0_rgba(23,59,71,0.2)] transition-all duration-200 hover:scale-105 hover:bg-[#ef5367] hover:text-white active:scale-95"
            >
              <X className="h-5 w-5" strokeWidth={3} />
            </button>
            <div className="mb-3 flex justify-center">
              <Chicken className="h-24 w-24" />
            </div>
            <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-emerald-600">Hasil Tahap {level.id}</p>
            <h3 id="win-modal-title" className="text-3xl font-black leading-tight text-emerald-700 sm:text-4xl">Berhasil Menyeberang!</h3>
            <div className="mx-auto mt-5 rounded-2xl border-2 border-emerald-200 bg-emerald-50 px-5 py-4">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-emerald-700">Skor Akhir</p>
              <div className="mt-1 flex items-center justify-center gap-2 text-4xl font-black text-slate-800">
                <Trophy className="h-8 w-8 text-amber-500" fill="currentColor" />
                3<span className="text-lg font-bold text-slate-500">/3 bintang</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-500">Selesai dalam {runState.stepsUsed} langkah</p>
            </div>
            <p className="mt-4 text-sm font-medium leading-6 text-slate-500">Algoritmamu berhasil membawa ayam melewati semua rintangan.</p>
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => { sfx.click(); onNextStage(); }}
                className="game-run-button flex items-center justify-center gap-2 rounded-xl py-3 text-lg font-black text-white transition-all duration-200 hover:brightness-110 active:translate-y-[2px]"
              >
                Tahap Berikutnya
              </button>
              <button
                type="button"
                onClick={() => { sfx.click(); resetPositions(); }}
                className="game-reset-button flex items-center justify-center gap-2 rounded-xl py-3 font-bold transition-all duration-200 hover:brightness-110 active:translate-y-[2px]"
              >
                <RotateCcw className="h-5 w-5" />
                Coba Lagi
              </button>
              <button
                type="button"
                onClick={() => { sfx.click(); onBack(); }}
                className="rounded-xl py-2.5 text-sm font-black text-slate-500 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-800"
              >
                Kembali ke Peta
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
