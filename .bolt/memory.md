# Project memory

## Product intent & audience

- "Koding dan Kecerdasan Artifisial" (KKA) learning game for Indonesian 5th-grade elementary students (Kelas 5 SD).
- Turn-based "program-then-run" crossy-road style puzzle: students queue commands (MAJU/KIRI/KANAN/DIAM) then execute step-by-step.
- Designed for classroom projector use: large buttons, readable text, teacher freedom mode.
- 12 hardcoded stages across 3 phases, all now featuring roads AND rivers (riverRows + floating logs). Fase 1 = intro traffic + first river/log mechanics; Fase 2 = opposing currents + two debugging stages (2-4 with 5× MAJU pre-fill, 2-4 "Jebakan Sungai"); Fase 3 = master challenges incl. dual rivers with opposing currents, transit islands, 3-3 debugging stage (wrong KIRI pre-fill), and final exam 3-4.
- Deterministic turn model extended with river/log mechanics: ridingLogDir tracking; logs shift 1 tile per turn with 5-column wraparound; player carried ±1 x when riding; two new error messages: "Terbawa arus sungai keluar jalur!" (carried off-board) and "Byur! Ayam tenggelam di sungai!" (in river without log).
- Difficulty patterns in hints: riding logs with current, log-to-log transfers across opposing currents, timed gap entry between rocks, zig-zag + DIAM timing.
- Earlier partially-scoped requests (grass texture detail via SVG/Canvas; ScorePopup overlay) were superseded by explicit "change nothing visual" constraints; only stage data + river feature applied. Confirm if still wanted.

## Brand personality & voice

- Playful, encouraging, educational; all UI copy in Indonesian ("Langkah: X / maxSteps", "Kembali ke Peta", "Berhasil Menyeberang!", "Tahap Berikutnya").
- Cute minimalist mascot (chicken avatar); Duolingo-like adventure map tone.
- Specific friendly error feedback incl. river messages: "Terbawa arus sungai keluar jalur!", "Byur! Ayam tenggelam di sungai!".
- Narrative strategy-guiding hints, e.g. "Naiklah ke kayu dan biarkan arus membawamu!", "Algoritma bawaan salah arah sejak langkah pertama!".

## Visual design & UX direction

- Vite + React, JSX, Tailwind, lucide-react only (per `.bolt/prompt`).
- Map screen: winding S-curve SVG path connecting Fase 1 → 2 → 3 stage nodes with star badges; Duolingo-style layout.
- Gameplay: 2-column layout — left 5x6 grid board (goal grass y=0, start grass y=5, dashed lane markings, traffic arrows; river rows rendered as bright blue water with subtle ripples and current-direction arrows at edges, styled to match existing asphalt road look); right algorithm builder panel.
- River visuals: brown log sprites with wood-grain texture and direction arrows; chicken clearly rendered standing on top of logs while crossing; large decorative trees removed from grass (only small bushes/rocks/grass) so no column appears blocked.
- Animation architecture: stable persistent entity tokens with CSS `left/top` transitions (no per-cell re-creation); rAF timing with delta capped at 0.05s, no `setInterval`; movement always interpolated; easing conventions — enter ease-out, exit ease-in, hover ease-in-out (`duration-300 ease-in-out`), spring accents `cubic-bezier(0.34, 1.56, 0.64, 1)`.
- Command queue: numbered slots 1..maxSteps, click to remove, running command highlighted during 550ms turns.
- Big green "Jalankan Algoritma" play button; Reset (keeps queue) and "Hapus Semua" (clears).
- Header: "Mode Bebas Guru" toggle (default ON) + sound mute.
- Web Audio generated sounds (click, step, crash, win fanfare) — no audio files.
- Shake animation on errors; celebratory win modal with steps used and next-stage CTA; consistent easing throughout.
- Hint reveal via "Butuh petunjuk?" button.

## Decisions, constraints & rationale

- Turn order: (A) player move with bounds/rock/vehicle checks → ridingLogDir set if landing on river row with log present → (B) vehicles and logs each shift 1 tile with wraparound `(x±1+5)%5`; ridden player shifts ±1, error if exits 0..4 → (C) vehicle-player collision, drowning check (river row without log), win check at goal.
- Execution halts on first error with its Indonesian message.
- Prior refactors (stage replacement, animation, river feature) all preserved layout, 4 command-button colors, Jalankan/Reset buttons, phase map, sounds, SVG assets, and gameplay logic — explicit standing constraint.
- Visual smoothness rules project-wide: no `setInterval` loops, no position snaps, no `Math.random()` jitter; batch state updates.
- Progress persistence via Supabase (stars per stage); env-based client config; teacher mode unlocks navigation but still tracks stars.
- No extra UI/icon/theme packages beyond template defaults.
- New stage datasets verified solvable via Node-based solver script (export-syntax issue blocked test runner; temporary script reused stage file directly); e.g. 3-4 completes exactly 11/11 steps.

## Open questions & assumptions

- Earlier grass-texture and ScorePopup requests remain unapplied (superseded by "change nothing visual"); confirm if still desired.
- Star rating criteria unspecified — implementation infers completion stars; confirm graded stars.
- Supabase auth unused; progress anonymous/local-device — confirm if per-student identity needed.
- Web Audio sounds assumed acceptable for classroom.
- Projector-first (desktop); CSS `left/top` transitions may need transform-based variant if mobile performance matters.
- Solvability verified by one-off solver script, not automated in CI; future stage edits should re-run a similar check.