# FinVera

FinVera is an educational financial-literacy app with interactive lessons, calculations, games, and a virtual investment portfolio. The Review III update adds quiz-evidence recommendations, a calmer green and neutral palette with Light/Dark/System themes, server-confirmed trades, recoverable progress saves, and targeted correctness and access fixes.

## Deployed Review III version

This repository root contains the Groww-inspired PBL 3 application from `PBL3/FInVera API/FInVera/FInVera`. The original local Review III copy and its presentation evidence remain in the PBL3 folder.

The website deploys from `main` to Vercel at https://finvera-nine.vercel.app. Production uses the connected Neon Free PostgreSQL database and private `JWT_SECRET` and `GEMINI_API_KEY` environment variables. After pulling the database environment, run `npm run db:migrate` to apply the idempotent base schema and Review III progress columns. Environment files and local accounts are excluded from Git.

## Run locally

Use the existing Node.js installation and dependencies. If installing on another machine, run `npm ci` first. Copy `.env.example` to `.env.local` and supply your own Gemini key and session secret. Never share `.env.local`.

```powershell
npm run dev -- --port 3013
```

Open http://localhost:3013. The deployment copy uses Webpack and Next.js's standard `.next` output folder. `FINVERA_DIST_DIR` can select an isolated output folder such as `.next-review3`. The original extracted PBL 3 copy keeps its separate local build folder. The default data store is `.data/finvera_db.json`; `FINVERA_DATA_DIR` can select an isolated demonstration folder.

## Check the project

```powershell
npm run typecheck
npm test
npm run build
```

For a build while the dev server is running, set a separate output folder first:

```powershell
$env:FINVERA_DIST_DIR='.next-review3-build'
npm run build
Remove-Item Env:FINVERA_DIST_DIR
```

## Implemented educational scope

- 30 lessons over six levels, four money missions, four games, 14 playable glossary concepts, five calculators, and seven illustrative assets.
- Guest and email/password sessions, learner preferences and onboarding, progress, XP, achievements, and a five-question self-reported health check.
- Server-graded lesson checks with saved attempts, an explained rule-based recommendation, and six topic summaries. Quiz accuracy is activity evidence, not a validated financial-readiness measure.
- Virtual buy/sell execution using catalog prices, validated integer units, serialized learner mutations, confirmed balances, and transaction history.
- Zero-return SIP and zero-interest EMI boundaries, with beginning-of-month deposits in the SIP/compound-growth estimate.
- Vera's contextual streaming explanations, explicit answer completion, recoverable interruption handling, and retry controls. The external Gemini service requires a valid key and internet.
- Ordered progress/profile/health saves with a visible retry banner, and a confirmed server reset of learning progress, health answers and the virtual portfolio. Reset preserves the learner profile.

## Appearance

Use the sun/moon button in the landing or application header to switch light/dark. Profile & Settings > Appearance offers Light, Dark and System. The choice stays in this browser, survives reloads and synchronizes across tabs. System follows device changes; theme initialization runs before paint. Shared colors cover the existing pages, charts, games, dialogs and tutor. Theme storage is separate from account learning data.

The dedicated browser suite in `../../../review-3/verify-dark-mode.cjs` passed 28/28 checks; evidence includes real captures and six selected text-color contrast pairs. This is targeted verification, not a full accessibility audit.

## Visual refinement

The dashboard shows actual level completion in a theme-aware SVG ring. Growth projections use proportional principal/gain bars, exact selected-year values and a complete annual table. Select a bar by click or touch; use Left/Right, Home and End keys to move between years. The calculations are unchanged, and projections are illustrative. Dedicated browser checks passed 10/10; see `../../../review-3/evidence/visual-improvement-results.json`.

## Access and storage boundaries

The OTP screen is a development demonstration. It generates a single-use local code and sends no SMS. The universal `123456` bypass has been removed, and OTP endpoints are disabled in production. Unverified Google/Apple placeholder endpoints are disabled; a complete provider integration is future deployment work. Use email/password or guest access for the demonstration.

Local JSON supports a single-process demo; it is not a multi-server database. Hosted deployments use PostgreSQL and never fall back to local files. `npm run db:migrate` applies the base schema and `migrations/003-review-iii-assessments.sql`, including quiz evidence and gamification fields. No live market feed, real-money transaction, or bank/broker connection is part of this educational scope.

## Review III materials

See `../../../review-3/` for the comparison with Review II, captured UI evidence, browser/API test report, presentation, report, user manual, and demonstration notes. The previous handover describes the earlier architecture; this README and the Review III evidence describe the updated behavior.
