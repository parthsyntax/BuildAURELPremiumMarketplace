# Project memory

## Product intent & audience

- StudyNest: study planner landing page for college students; helps organize subjects, deadlines, and daily study sessions.
- Primary conversion goal: waitlist signups. No invented testimonials, stats, or client logos; every button/link must work.
- Demo-only waitlist form: validate inline, show success message, never send or store data.

## Brand personality & voice

- Friendly, calm, encouraging; frames studying as low-stress and organized.
- Copy stays concrete (subjects, deadlines, daily plan) and honest about early-access status (free during early access, browser-based, waitlist members hear about launch first).

## Visual design & UX direction

- Light theme; deep indigo primary, soft amber accent (amber for primary CTAs), neutral light grays.
- Sora for headings, Inter for body.
- Rounded cards, subtle fade-up/scroll-reveal animations that respect `prefers-reduced-motion`.
- Layout patterns established: sticky blurred navbar (mobile menu button + dropdown; closes on link click, Escape, outside tap); two-column hero with pure HTML/CSS dashboard mockup (weekly bar chart, deadlines list, focus-time progress ring); 1/2/4-column feature card grid; 3 numbered steps for how-it-works; single-open accessible FAQ accordion; indigo waitlist panel with inline errors and aria attributes.
- Responsive targets: 360px, 768px, 1440px. Keyboard friendly, semantic, fast.

## Decisions, constraints & rationale

- Built as static HTML/CSS/JS with semantic markup for accessibility and speed.
- Smooth-scroll navigation from all CTAs to real sections (waitlist button → form; "See how it works" → that section).
- Success message personalizes with the user's first name and offers an "add another entry" reset.
- Starter files were removed; project compiles cleanly.

## Open questions & assumptions

- Assumes waitlist submissions stay purely client-side until a real backend/endpoint exists.
- FAQ answers (free during early access, browser on phones, launch timing) are current copy; may need updating closer to launch.
- No analytics, SEO metadata, or favicon requirements have been specified yet.