# Project memory

## Product intent & audience

- "Koding dan Kecerdasan Artifisial" (KKA) learning game for Indonesian 5th-grade elementary students (Kelas 5 SD).
- Turn-based "program-then-run" crossy-road style puzzle: students queue commands (MAJU/KIRI/KANAN/DIAM) then execute step-by-step.
- Designed for classroom projector use: large buttons, readable text, teacher freedom mode.
- 12 hardcoded stages across 3 phases, all featuring roads AND rivers (riverRows + floating logs). Fase 1 = intro traffic + first river/log mechanics; Fase 2 = opposing currents + two debugging stages (2-4 with 5× MAJU pre-fill, "Jebakan Sungai"); Fase 3 = master challenges incl. dual rivers with opposing currents, transit islands, 3-3 debugging stage (wrong KIRI pre-fill), final exam 3-4 (solvable in exactly 11/11 steps).
- Deterministic turn model: ridingLogDir tracking; logs shift 1 tile per turn with 5-column wraparound; player carried ±1 x when riding; error messages "Terbawa arus sungai keluar jalur!" and "Byur! Ayam tenggelam di sungai!".
- Difficulty patterns in hints: riding logs with current, log-to-log transfers across opposing currents, timed gap entry, zig-zag + DIAM timing.
- TypeScript flavor of the Vite React template is in use (user refers to "React + TypeScript + Tailwind CSS project").

## Brand personality & voice

- Playful, encouraging, educational; all UI copy in Indonesian ("Langkah: X / maxSteps", "Kembali ke Peta", "Berhasil Menyeberang!", "Tahap Berikutnya", "Coba Lagi").
- Cute minimalist mascot (chicken avatar); Duolingo-like adventure map tone.
- Narrative strategy-guiding hints, e.g. "Naiklah ke kayu dan biarkan arus membawamu!".

## Visual design & UX direction

- Vite + React + TypeScript, JSX, Tailwind, lucide-react only (per `.bolt/prompt`); `@/` path alias.
- Map screen: adventure-map aesthetic with SVG bezier-curve winding path (`C`/`Q` commands, no straight lines/sharp angles), drop shadows via SVG filters/Tailwind, stage nodes with lucide-react icons (star/lock/trophy/map-pin), completed vs locked styling (bright vs grayed), `animate-pulse`/`animate-bounce` on active node.
- Desktop map: centered map with stage buttons symmetrically on both sides; right-side buttons must match left-side exactly (size, padding, radius, font, hover/active/disabled states, icon placement, shadows).
- Result display is now a centered modal overlay after stage completion: prominent final score (3/3 stars, steps used), "Coba Lagi" (retry), "Tahap Berikutnya", "Kembali ke Peta", semi-transparent dark clickable backdrop, Tailwind fade-in transitions, simple/clean per game aesthetic. Removed an unused icon import after node redesign.
- Gameplay: 2-column layout — left 5x6 grid board (goal grass y=0, start grass y=5, dashed lane markings, river rows as bright blue water with ripples and current arrows); right algorithm builder panel.
- River visuals: brown log sprites with wood-grain texture and direction arrows; chicken rendered standing on logs; no large decorative trees on grass.
- Animation: stable persistent entity tokens with CSS `left/top` transitions; rAF timing (delta capped 0.05s), no `setInterval`; easing conventions — enter ease-out, exit ease-in, hover ease-in-out (`duration-300 ease-in-out`), spring accents `cubic-bezier(0.34, 1.56, 0.64, 1)`.
- Command queue: numbered slots 1..maxSteps, click to remove, running command highlighted during 550ms turns. Big green "Jalankan Algoritma"; Reset (keeps queue), "Hapus Semua" (clears).
- Header: "Mode Bebas Guru" toggle (default ON) + sound mute. Web Audio generated sounds, no audio files. Shake on errors. Hint reveal via "Butuh petunjuk?".
- Fully responsive layouts expected (mobile + desktop).

## Decisions, constraints & rationale

- Turn order: (A) player move with bounds/rock/vehicle checks → ridingLogDir set on river row with log → (B) vehicles and logs shift 1 tile with wraparound `(x±1+5)%5`; ridden player shifts ±1, error if exits 0..4 → (C) collision, drowning check, win check.
- Execution halts on first error with its Indonesian message.
- Standing constraint from prior refactors: preserve layout, 4 command-button colors, Jalankan/Reset buttons, gameplay logic, sounds, SVG assets — map/modal changes were scoped to map screen and result modal only.
- Visual smoothness rules: no `setInterval`, no position snaps, no `Math.random()` jitter; batch state updates.
- Progress persistence via Supabase (stars per stage); env-based client config; teacher mode unlocks navigation but tracks stars.
- No extra UI/icon/theme packages beyond template defaults.
- Stage datasets verified solvable via Node-based solver script; 3-4 completes exactly 11/11 steps.
- Type-check, lint, and build all pass after the map/modal rework.

## Open questions & assumptions

- ScorePopup concept has now been delivered as the centered result modal; the earlier grass-texture detail request remains unapplied — confirm if still desired.
- Star rating criteria unspecified — modal assumes 3/3 on completion; confirm graded stars.
- Supabase auth unused; progress anonymous/local-device — confirm if per-student identity needed.
- Web Audio sounds assumed acceptable for classroom.
- Projector-first (desktop); CSS `left/top` transitions may need transform-based variant if mobile performance matters.
- Solvability checks are one-off scripts, not automated in CI; re-run after stage edits.