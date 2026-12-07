# Project memory

## Product intent & audience

- "Koding dan Kecerdasan Artifisial" (KKA) learning game for Indonesian 5th-grade elementary students (Kelas 5 SD).
- Turn-based "program-then-run" crossy-road style puzzle: students queue commands (MAJU/KIRI/KANAN/DIAM) then execute step-by-step.
- Designed for classroom projector use: large buttons, readable text, teacher freedom mode.
- 12 hardcoded stages across 3 phases (Fase 1–3), each with exact grid data (start, goal, roadRows, rocks, vehicles, maxSteps, hint); Stage 2-4 is a debugging mission with pre-filled wrong `initialCommands`.

## Brand personality & voice

- Playful, encouraging, educational; all UI copy in Indonesian ("Langkah: X / maxSteps", "Kembali ke Peta", "Berhasil Menyeberang!", "Tahap Berikutnya").
- Cute minimalist mascot (chicken/duck avatar); Duolingo-like adventure map tone.
- Error feedback is specific and friendly: "Keluar dari jalur!", "Tersangkut batu penghalang!", "Menabrak kendaraan!", etc.

## Visual design & UX direction

- Framework: Vite + React, JSX, Tailwind CSS, Lucide React icons only (per `.bolt/prompt` global instructions).
- Map screen: winding S-curve path (SVG track) connecting Fase 1 → 2 → 3 stage nodes with star badges; Duolingo-style path layout.
- Gameplay view: 2-column layout — left: 5x6 grid board (goal grass at y=0, start grass at y=5, dashed lane markings, directional traffic arrows); right: algorithm builder panel.
- Animation architecture (refactored for smoothness):
  - Rendered entities (vehicles, chicken) are stable persistent tokens with CSS `left/top` transitions instead of re-created per-cell overlays — eliminates flicker/jump.
  - Turn timing uses `requestAnimationFrame` with capped delta time (`Math.min(rawDelta, 0.05)`), no `setInterval`.
  - Positional movement is always interpolated (lerp-style transitions), never snapped.
  - Easing conventions: enter = ease-out, exit = ease-in, hover/interactive = ease-in-out (`transition-all duration-300 ease-in-out`), spring accents via `cubic-bezier(0.34, 1.56, 0.64, 1)`.
- Command queue shows numbered slots 1..maxSteps; click a block to remove; running command highlighted during 550ms-per-turn execution.
- Big green "Jalankan Algoritma" play button, Reset (keeps queue) and "Hapus Semua" (clears queue) buttons.
- Header: "Mode Bebas Guru" toggle (default ON, unlocks all stages) plus sound mute toggle.
- Sound effects generated in-app via Web Audio (click, step, crash, win fanfare) — no audio files.
- Shake animation on errors; celebratory win modal showing steps used and next-stage CTA — all with consistent easing.
- Hint system: "Butuh petunjuk?" button reveals per-stage hint.

## Decisions, constraints & rationale

- Deterministic turn order: (A) player moves with collision/bounds checks → (B) all vehicles move 1 tile simultaneously with wraparound on 5 columns (`(x±1+5)%5`) → (C) vehicle-on-player collision check, then win check at goal.
- Execution halts on first error with the corresponding Indonesian message.
- Animation refactor was done without altering simulation rules, collisions, command queue, sounds, Supabase progress, or the 12 stage datasets.
- Visual smoothness rules now apply project-wide: no `setInterval` animation loops, no raw position jumps, no `Math.random()` jitter; batch state updates to avoid visual snaps.
- Progress persistence via Supabase (stars per stage survive reload); env-based client config.
- Teacher mode unlocks navigation but still tracks completed stars.
- No additional UI/icon/theme packages installed beyond template defaults.

## Open questions & assumptions

- Star rating criteria (e.g., steps used vs. maxSteps) not explicitly specified — implementation infers completion stars; confirm if graded stars are desired.
- Supabase auth unused; progress is anonymous/local-device — confirm if per-student identity is needed.
- Web Audio-generated sounds assumed acceptable for classroom use.
- Mobile/responsive behavior unverified — app is projector-first (desktop/large screen); CSS transitions on `left/top` may need a GPU-friendly variant (transform) if mobile performance matters.