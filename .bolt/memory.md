# Project memory

## Product intent & audience

- "Koding dan Kecerdasan Artifisial" (KKA) learning game for Indonesian 5th-grade elementary students (Kelas 5 SD).
- Turn-based "program-then-run" crossy-road style puzzle: students queue commands (MAJU/KIRI/KANAN/DIAM) then execute step-by-step.
- Designed for classroom projector use: large buttons, readable text, teacher freedom mode.
- 12 hardcoded stages across 3 phases (Fase 1–3), each with exact grid data (start, goal, roadRows, rocks, vehicles, maxSteps, hint; some with pre-filled wrong `initialCommands`).
- Stage data was replaced (latest change) with harder configurations for Kelas 5 SD: tighter step limits (maxSteps 6–12), multi-lane weaving (up to 3 adjacent road rows), two-way traffic, and two debugging stages (2-4 "Kesalahan Timing" with 5× MAJU pre-fill; 3-3 with wrong first-turn KIRI pre-fill). Fase 1 = sequencing/dead-ends/timing; Fase 2 = two-way traffic + debugging; Fase 3 = master challenges incl. 3-lane "Tiga Jalur Berirama" and final exam stage 3-4.
- Difficulty-solving patterns embedded in hints: waiting/side-slipping for gaps, safe transit islands between lanes, slipstreaming behind vehicles, zig-zag + DIAM timing.
- User also requested (earlier, partially scoped): grass texture detail (color variation, individual blades) via SVG/Canvas with gradients, drop shadows and ground ellipse shadows — only as rendering/visual changes; and a ScorePopup component (overlay `bg-black/60 backdrop-blur-sm`, scale+fade entrance, score display, "Main Lagi" restart button) triggered on game over — with strict constraint to not alter game logic, layout, colors, SVG assets, sounds, or buttons. Confirm which of these visual/popup requests were actually applied vs. superseded by the later "change nothing visual" constraint.

## Brand personality & voice

- Playful, encouraging, educational; all UI copy in Indonesian ("Langkah: X / maxSteps", "Kembali ke Peta", "Berhasil Menyeberang!", "Tahap Berikutnya").
- Cute minimalist mascot (chicken/duck avatar); Duolingo-like adventure map tone.
- Error feedback is specific and friendly: "Keluar dari jalur!", "Tersangkut batu penghalang!", "Menabrak kendaraan!", etc.
- Stage hints are narrative and strategy-guiding, e.g. "Jangan diam di tengah jalan!", "Algoritma bawaan salah arah sejak langkah pertama!".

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
- Stage dataset replacement was done without altering UI layout, colors, SVG assets, grid rendering, sounds, buttons, or any gameplay logic — only the 12-stage configuration changed (explicit user constraint).
- Animation refactor likewise preserved simulation rules, collisions, command queue, sounds, Supabase progress.
- Visual smoothness rules apply project-wide: no `setInterval` animation loops, no raw position jumps, no `Math.random()` jitter; batch state updates to avoid visual snaps.
- Progress persistence via Supabase (stars per stage survive reload); env-based client config.
- Teacher mode unlocks navigation but still tracks completed stars.
- No additional UI/icon/theme packages installed beyond template defaults.

## Open questions & assumptions

- The request batch contained partially conflicting instructions: detailed texture work (grass blades, gradients, drop shadows) and a ScorePopup component vs. a final constraint to change no visuals and only update stage data. Assistant applied only the stage data; confirm whether texture detail and ScorePopup are still wanted.
- Star rating criteria (e.g., steps used vs. maxSteps) not explicitly specified — implementation infers completion stars; confirm if graded stars are desired.
- Supabase auth unused; progress is anonymous/local-device — confirm if per-student identity is needed.
- Web Audio-generated sounds assumed acceptable for classroom use.
- Mobile/responsive behavior unverified — app is projector-first (desktop/large screen); CSS transitions on `left/top` may need a GPU-friendly variant (transform) if mobile performance matters.
- Tighter maxSteps (down to 6 in 2-4) assumed still solvable within the deterministic turn model; no automated solvability check exists for the new datasets.