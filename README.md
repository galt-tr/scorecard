# Selfish Sons Golf Tracker 🏌️

A mobile-first PWA scorekeeping app built by the boys, for the boys.

## Tech Stack
- **Frontend:** Next.js 16 + React + TypeScript
- **Styling:** Tailwind CSS
- **Database:** SQLite + Drizzle ORM
- **Hosting:** Vercel

## Getting Started

```bash
# Install dependencies
npm install

# Generate database migrations
npm run db:generate

# Push schema to database
npm run db:push

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) on your phone (same network) to use.

## Features

### MVP ✅
- [x] Track rounds with hole-by-hole scoring
- [x] Player profiles (Dylan, Connor, Kevin)
- [x] Mobile-friendly scorecard UI
- [x] Color-coded scores (eagle/birdie/par/bogey)

### In Progress
- [ ] Persist rounds to SQLite
- [ ] Course database (RT, Wild Dunes, etc.)
- [ ] Round history and stats

### Future
- [ ] GHIN handicap integration
- [ ] Head-to-head stats and leaderboards
- [ ] Shot tracking (fairways hit, GIR, putts)
- [ ] Sim session import (Awesome Golf CSV)
- [ ] Shit-talking generator based on performance

## Database Schema

See `src/db/schema.ts` for the full data model.

## Scripts

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run db:generate  # Generate migrations
npm run db:push      # Push schema to DB
npm run db:studio    # Open Drizzle Studio
```

## Contributors
- Dylan (@dymurray) - Driver issues, ceiling holes
- Connor (@ConnorAroundTheWorld) - Break 80 aspirations  
- Kevin - 110+ denier (allegedly)

---

*"fragile swing protection mode"* - Ghanima, 2026
