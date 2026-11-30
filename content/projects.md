# Project Profiles

Source content for the portfolio site. Each profile: **what it is**, **stack**, **systems**.
Written from the actual repositories in `DEV/`, not from memory.

---

### Rite Quest
**A micro-task accountability platform.** A participant gets one task a day, submits proof,
and moves through a multi-day challenge alongside a small squad — nudged over WhatsApp,
Telegram, email and web push, with AI proof review and a conversational coach.

**Role** — one of the **two main developers** on the project, and a principal author of many
of the systems described below.

**Stack** — Next.js 16 (App Router), React 19, TypeScript, Tailwind, Prisma + MySQL,
Anthropic Claude, OpenAI, node-cron, PM2 on an Ubuntu VPS behind Cloudflare and an F5 WAF.

**Systems**
- A **33-model Prisma domain** — Client → Project → Cohort → Group → Squad → Participant,
  crossed with Challenge → Stage → Task.
- A **task-selection engine** with eight choice modes: fixed, random-from-pool, curated,
  individual 1-of-2/1-of-3, squad/group/cohort majority vote, buddy-assigned and
  facilitator-assigned — each rendering a different participant surface.
- Polls open inside an hourly tick and resolve on a strict majority of the *scope population*,
  not of turnout.
- A **scoring engine**: 80–120 points with decay, streak multipliers, position bonuses,
  last-place penalty, paid postponements and a two-day catch-up window.
- Multi-channel bot delivery and an AI reviewer that decides whether submitted proof counts.

**Scale** — 3,309 commits. Live at `rite.quest`, staging at `rimon.studio`.

---

### MINC Platform
**Multi-Intelligent Networked Coordinator — a platform of specialized AI apps for personal
productivity.** Five independent applications sharing one PostgreSQL database.

**Stack** — TypeScript throughout, Express, React, Vite, Tailwind, Zustand, React Query,
Expo / React Native, React Flow, Vercel. npm workspaces.

**Systems**
- **minc-backend** — shared Express API with SQL migrations tracked in a `migrations` table
  and agent definitions authored as YAML prompts.
- **minc-desktop** — Vite + React web client.
- **minc-studio** — a *visual AI agent builder* on React Flow.
- **minc-mobile** — native iOS/Android via Expo Router.
- **minc-admin** and **minc-analytics** — separate dashboards on their own ports.
- **minc-client-contracts** — one shared pure-TypeScript package of wire shapes, kept
  byte-identical across mobile and desktop so the two clients can never drift.
- GitHub Actions CI, Husky pre-commit hooks, a dedicated test dashboard, a security work log
  and a written platform-security architecture.

**Scale** — 1,165 commits · 882 `.ts`, 370 `.tsx`, 150 `.sql`.

---

### Dominic (Toolbox)
**A desktop application that replaces scattered online services with local tools.** Files and
audio never leave the machine.

**Stack** — Tauri 2, **Rust** (~150 source files) + React + TypeScript + Vite + Tailwind,
three.js, whisper.cpp with **CUDA**.

**Systems**
- **VoiceTool** — hold Ctrl+Space anywhere in Windows, speak, release; local Whisper on GPU
  transcribes and pastes at the cursor, with an always-on-top waveform overlay.
- **Converter** — offline batch PDF operations (merge, split, rotate, watermark, compress,
  protect, PDF↔image, text extraction) plus image conversion.
- **DiskTool** — disk-space manager with a parallel filesystem walk *and* a near-instant
  elevated **NTFS MFT fast scan**, visualized as a linked treemap / sunburst / folder view.
- Deliberate **crate decomposition**: converter, scanner and reclaim logic were split into
  standalone workspace crates specifically so their test suites link no Tauri and no CUDA
  and therefore actually run — roughly **425 tests** across the two runnable suites.
- An elevated sidecar process returns a whole scan tree over bincode.

**Scale** — 336 commits. Known issues, benchmarks and architecture are documented, including
a test suite honestly marked as blocked on the dev machine.

---

### CORSS
**A shipped mobile app for endurance athletes** — runners and cyclists. Three AI-driven daily
touchpoints around workouts: evening planning, morning briefing and post-workout review.

**Stack** — React Native + Expo, Node.js + Express + TypeScript, Prisma + Supabase Postgres,
Vite + React admin dashboard.

**Systems**
- **Three fully independent applications** — backend, mobile frontend, admin — with separate
  deployments, communicating only over a versioned `/api/v1/` REST surface.
- A `sync-types.sh` step copies one `shared.types.ts` from backend to both clients, so the
  type contract has a single owner.
- **Row-level security discipline**: because Postgres is exposed through PostgREST, every new
  table ships `ENABLE ROW LEVEL SECURITY` + `REVOKE ALL FROM anon, authenticated` in the same
  migration that creates it. The repo documents a real incident where four tables were left
  anon-writable for months because `db:push` skipped the migration path — and the process
  change that followed.
- Strava integration, Google OAuth, analytics, and a written handover playbook.

**Shipped** — signed APK and AAB, App Store and Google Play assets. 50 commits.

---

### AI Ghost Team
**A control plane for a team of AI agents, where the repository *is* the system.** Every
agent's prompt, rules, goals, knowledge, task queue and run history live in git. A Claude
account is only an *engine*: it clones the repo, reads its assigned agent folder, and obeys it.

**Stack** — Next.js dashboard, TypeScript, YAML-defined agents, Markdown knowledge packs.

**Systems**
- **Engine/agent separation** — `engines.yaml` is the only account-specific file, so any
  account can drive any agent, one account can drive several, and the mapping can change daily
  without an agent noticing.
- **Connector slots** — products, repos and workspaces enter through per-agent config; slots
  hold names and ids only, never credentials.
- **Queue and runs as git** — the coordinator summons an agent by committing a task file;
  every pass that does work commits a run report. That commit stream *is* the team's status.
- A Next.js dashboard that reads and writes the repo directly and holds no state of its own.
- Hard invariants: secrets never enter the repo; agents propose but humans approve — PRs are
  opened, not merged.

**Scale** — 132 commits.

---

### Sensei AI
**A Japanese-learning platform with spaced repetition and AI-generated stories**, synchronized
across web, mobile and admin.

**Stack** — pnpm + **Turborepo** monorepo, Next.js 15, Expo SDK 55, Supabase (Postgres, auth,
Edge Functions), TypeScript + Zod, Gemini.

**Systems**
- **`packages/srs-engine`** — a pure SM-2 spaced-repetition scheduler, isolated from any UI.
- **`gemini-proxy` Edge Function** — story generation and translation on `gemini-3-pro` with a
  `gemini-2.5-pro` fallback and `gemini-2.5-flash` for translation.
- **Enforced desktop↔mobile parity** — any feature on one frontend must be mirrored on the
  other, with shared packages as the default home for new helpers.
- A CSV import pipeline that upserts curriculum to Supabase and reports added/updated/removed,
  under a strict rule never to auto-delete a learner's SRS progress.
- Documented workarounds for real production bugs: `supabase-js`'s `getSession()` hanging 20+
  seconds during background token refresh, solved by subscribing to `onAuthStateChange` only,
  plus an in-flight guard against concurrent profile queries and a 15s UI safety timer.

**Scale** — 105 commits.

---

### Dev Master
**A desktop dashboard for managing every project on the machine** — the tool that tracks the
rest of this list.

**Stack** — Next.js 15, React 19, TypeScript, Tailwind, Prisma, **Electron**, `node-pty`,
xterm.js, Zustand, SWR, Recharts, **Anthropic Claude Agent SDK**, Google Generative AI.

**Systems** — project scanning and a per-project `devmaster.json` contract for roadmap,
milestones and task state; embedded terminals through `node-pty` + xterm.js; drag-and-drop
task boards via dnd-kit; agent integration through the Claude Agent SDK; packaged as a desktop
app with electron-builder.

---

## Notes before publishing

1. **CORSS confidentiality** — CORSS is a real operational product with a handover playbook
   and store listings. Confirm what may be named publicly before it goes live.
2. **KAL-CULATE excluded** — a client/server/shared TypeScript workspace with knex and Docker,
   but no README and no stated purpose; it cannot be described accurately without opening the
   source.
3. **PATROLINK excluded** — a design document, an HTML mockup and meeting transcripts, with no
   implementation.
4. **Imagery already exists** for the included projects — `MINC/Screenshots/`,
   `prepi/qa-screenshots/`, CORSS store assets (`store-assets/screenshots-raw`,
   `app-store-iphone-6.9`, `google-play`, `CORSS_Feature_Image.png`, `Logo.png`), and
   Dominic's `v2-*.png`.
