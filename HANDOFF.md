# HANDOFF — TA

## Goal
A YouTube-like video platform with a Netflix-style interface (dark theme, hero banner, horizontal category rows, smooth hover effects, clean video player).

## Current Status
- Project foundation complete
- Mock data, Hero, VideoCard, ContentRow implemented
- Home page now looks like Netflix (hero + multiple horizontal rows)
- Ready for watch page + basic player

## Decisions Made
- **Stack**: Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- **UI Style**: Netflix-inspired (dark `#141414`, cinematic, horizontal carousels, large hero)
- **Data**: Start with rich mock data (no real backend yet)
- **Video Player**: Start with HTML5 `<video>` + custom controls (can upgrade later)
- **No auth / no real upload** in the first milestones
- Keep the project simple and beautiful first; add complexity later
- Using `lucide-react` for icons
- Thumbnails currently use picsum.photos + pravatar (easy to replace later)

## What’s Done
- [x] Project goal clarified
- [x] HANDOFF.md + ROADMAP.md
- [x] Scaffold Next.js 16 + TypeScript + Tailwind
- [x] Dark theme & global styles
- [x] Types + rich mock video data
- [x] Hero / Billboard component
- [x] VideoCard with hover effects
- [x] ContentRow (horizontal scroll + arrows)
- [x] Home page with multiple rows

## Immediate Next Steps
1. Create `/watch/[id]` page
2. Basic custom video player
3. Related videos section
4. Simple top navigation bar

## Notes for Next AI
- Do **not** change anything under “Decisions Made” unless the human explicitly asks.
- Work in small, reviewable steps.
- Prefer clean, modern, production-quality UI over feature bloat.
- When creating files, always output full contents in FILE blocks.
- Tailwind v4 is being used (`@import "tailwindcss"` + `@tailwindcss/postcss`).
