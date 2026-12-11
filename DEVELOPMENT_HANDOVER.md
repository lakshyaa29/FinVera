## Focused visual extension (23 November 2026)

Dashboard SVG progress is driven by saved level completion. Calculator growth charts now use proportional stacked bars, exact selected-year readouts, keyboard/touch controls and a complete annual values table. Shared chart colors cover light and dark themes. Ten dedicated browser checks and the existing 46 deterministic checks passed, alongside typecheck and the production build. Financial calculations are unchanged.

## Review III extension: dark mode (23 November 2026)

Groww-inspired dark mode extends the existing color update. ThemeProvider, ThemeToggle/ThemePreference and theme-palette.css provide a saved Light/Dark/System preference across routes, charts, games and dialogs. The root bootstrap applies the preference before paint. Dedicated browser checks: 28/28, with six selected text contrast pairs above 4.5:1; full accessibility auditing remains separate. See the README and review-3 evidence for current behavior.

> Review III update, 23 November 2026: this is the earlier handover. Use README.md and ../../../review-3/ for the current verified inventory, color system, assessment/recommendation flow, persistence fixes, and access restrictions. Production readiness is not established by this handover.

# 📘 FinVera — Complete Development Handover & Architecture Guide

> **Project:** FinVera (Financial Literacy & Simulated Investing Platform)  
> **Target Audience:** Indian youth, students, and young professionals (Ages 13–35+)  
> **Tech Stack:** Next.js 16 (App Router), React 19, TypeScript 5.9, Tailwind CSS v4, Google Gemini AI, PostgreSQL / Local JSON Dual DB  
> **Status:** Earlier prototype architecture; see the Review III verification records  

---

## 📑 Table of Contents
1. [Executive Summary & Project Vision](#1-executive-summary--project-vision)
2. [Technology Stack & Core Dependencies](#2-technology-stack--core-dependencies)
3. [Repository Directory & File Structure](#3-repository-directory--file-structure)
4. [Complete Feature Breakdown](#4-complete-feature-breakdown)
   - [4.1 Multi-Method Authentication & Middleware](#41-multi-method-authentication--middleware)
   - [4.2 Personalized Onboarding System](#42-personalized-onboarding-system)
   - [4.3 Learner Dashboard](#43-learner-dashboard)
   - [4.4 6-Level Interactive Curriculum & Lesson Player](#44-6-level-interactive-curriculum--lesson-player)
   - [4.5 Simulated Investment Playground & Trade Engine](#45-simulated-investment-playground--trade-engine)
   - [4.6 Money Missions](#46-money-missions)
   - [4.7 5-Suite Financial Calculators](#47-5-suite-financial-calculators)
   - [4.8 Interactive Visual Glossary & Sandboxes](#48-interactive-visual-glossary--sandboxes)
   - [4.9 Financial Health Assessment](#49-financial-health-assessment)
   - [4.10 Gamification, Streaks, XP & Achievements](#410-gamification-streaks-xp--achievements)
   - [4.11 AI Financial Tutor ("Vera")](#411-ai-financial-tutor-vera)
   - [4.12 User Profile & Cohort Switching](#412-user-profile--cohort-switching)
5. [State Management & Data Architecture](#5-state-management--data-architecture)
   - [5.1 Dual-Engine Database Architecture (Postgres + JSON)](#51-dual-engine-database-architecture-postgres--json)
   - [5.2 Client Context & Optimistic State Sync](#52-client-context--optimistic-state-sync)
6. [API Endpoints Reference](#6-api-endpoints-reference)
7. [Design System & Neo-Brutalist Styling](#7-design-system--neo-brutalist-styling)
8. [Environment Setup & Running Locally](#8-environment-setup--running-locally)
9. [Database Schema Reference](#9-database-schema-reference)
10. [Recommended Next Steps & Roadmap for Teammate](#10-recommended-next-steps--roadmap-for-teammate)

---

## 1. Executive Summary & Project Vision

**FinVera** is an interactive, gamified personal finance platform designed specifically for young Indians entering the financial ecosystem for the first time. 

### Why FinVera was built:
- **Finance education is often dry, jargon-heavy, and theoretical.** FinVera solves this with interactive micro-interactions, sandboxes, and relatable Indian examples (₹, SIP, UPI, CIBIL, FD, Index Funds).
- **Fear of losing real money prevents beginners from investing.** FinVera provides a zero-risk simulated portfolio with ₹1,00,000 in virtual capital and realistic Indian asset classes.
- **Generic AI chat lacks financial guardrails.** FinVera features **Vera**, a customized AI tutor powered by Google Gemini with strict prompt guardrails, contextual awareness of the user's current page/lesson, and an educational persona that refuses speculative investment advice.

---

## 2. Technology Stack & Core Dependencies

| Category | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | `16.3.4` | Server-side rendering, API routes, middleware proxy |
| **UI Library** | React | `19.2.8` | Component model, hooks, streaming UI |
| **Language** | TypeScript | `5.9.3` | End-to-end type safety |
| **Styling** | Tailwind CSS | `4.3.3` | Neo-brutalist custom theme, utility classes |
| **AI Integration** | `@google/genai` | `^2.23.0` | Official Google Gemini SDK (`gemini-3.5-flash-lite` / `3.7`) |
| **Authentication** | `jose` & `bcryptjs` | `6.2.12` / `3.0.2` | Stateless JWT session tokens and password hashing |
| **Database** | `pg` + Custom JSON Adapter | `8.23.0` | Dual-mode: PostgreSQL in production, local JSON for zero-friction dev |
| **Visual Effects** | `canvas-confetti` | `1.9.4` | Milestone celebration particles for achievements & lesson completion |
| **Icons** | `lucide-react` | `1.44.0` | Iconography across navigation, cards, and calculators |

---

## 3. Repository Directory & File Structure

```text
FInVera/
├── .data/                               # Local file-based JSON DB storage (auto-generated)
│   └── finvera_db.json
├── public/                              # Static public assets & icons
├── src/
│   ├── app/                             # Next.js 16 App Router pages and API routes
│   │   ├── layout.tsx                   # Root HTML shell with font configuration & providers
│   │   ├── page.tsx                     # High-conversion landing page
│   │   ├── globals.css                  # Neo-brutalist design system tokens & utilities
│   │   ├── proxy.ts                     # Authentication & route protection middleware
│   │   ├── login/page.tsx               # Auth portal (Mobile OTP, Email/Password, Guest, OAuth)
│   │   ├── onboarding/page.tsx          # 5-step interactive onboarding questionnaire
│   │   ├── dashboard/page.tsx           # Central learner dashboard
│   │   ├── learn/
│   │   │   ├── page.tsx                 # 6-Level curriculum roadmap view
│   │   │   └── [lessonId]/page.tsx      # Gamified lesson player with micro-interactions
│   │   ├── practice/
│   │   │   ├── page.tsx                 # Simulated investment market & trading engine
│   │   │   └── missions/page.tsx        # 13 Interactive decision-making Money Missions
│   │   ├── calculators/page.tsx         # 5-Suite Financial Calculator tabbed interface
│   │   ├── glossary/page.tsx            # Visual interactive glossary (31 terms, sandboxes)
│   │   ├── health/page.tsx              # 6-question financial health assessment diagnostic
│   │   ├── achievements/page.tsx        # 12 Gamified achievements & unlock badges
│   │   ├── profile/page.tsx             # User profile, age cohort switching, reset data
│   │   └── api/                         # Backend API Route handlers
│   │       ├── auth/
│   │       │   ├── login/route.ts       # Email + password authentication
│   │       │   ├── signup/route.ts      # New user registration
│   │       │   ├── guest/route.ts       # Instant guest session provisioning
│   │       │   ├── logout/route.ts      # Session cookie invalidation
│   │       │   ├── me/route.ts          # Get current authenticated user session data
│   │       │   ├── otp/send/route.ts    # Mobile OTP dispatch (with dev sandbox support)
│   │       │   ├── otp/verify/route.ts  # 6-digit OTP verification & session issuing
│   │       │   └── oauth/
│   │       │       ├── google/route.ts  # Google OAuth authentication handler
│   │       │       └── apple/route.ts   # Apple Sign-In handler
│   │       ├── tutor/route.ts           # Gemini AI tutor streaming endpoint with rate limiter
│   │       ├── profile/route.ts         # User profile update handler
│   │       ├── progress/route.ts        # Lesson completion & XP sync
│   │       ├── trade/route.ts           # Buy/Sell simulated asset trade execution
│   │       └── health/route.ts          # Health quiz scores persistence
│   ├── components/                      # Modular UI components
│   │   ├── ai/
│   │   │   ├── AIChatPanel.tsx          # Sliding AI tutor chat drawer with streaming markdown
│   │   │   └── AITutorButton.tsx        # Floating trigger badge with bounce animation
│   │   ├── calculators/
│   │   │   ├── CalculatorGrowthChart.tsx # SVG visual compound growth area chart
│   │   │   ├── CompoundInterestCalc.tsx # Compound interest calculation engine UI
│   │   │   ├── SipCalculator.tsx        # Monthly SIP calculation engine UI
│   │   │   ├── InflationCalculator.tsx  # Inflation purchasing power calculator UI
│   │   │   ├── EmiCalculator.tsx        # Loan EMI & interest amortization UI
│   │   │   └── SavingsGoalCalc.tsx      # Target savings timeline calculator UI
│   │   ├── gamification/
│   │   │   ├── BossChallenge.tsx        # High-stakes multi-choice end-of-level challenge
│   │   │   ├── ComboIndicator.tsx       # Live streak combo multiplier badge
│   │   │   ├── DecisionCard.tsx         # Binary choice micro-interaction
│   │   │   ├── QuickFire.tsx            # 30-second timed quiz speed round
│   │   │   └── ScenarioSimulation.tsx   # Branching real-life money scenario widget
│   │   ├── glossary/
│   │   │   ├── ComparisonSection.tsx    # Side-by-side concept showdown (e.g. SIP vs Lumpsum)
│   │   │   ├── ConceptCard.tsx          # Interactive card for glossary terms
│   │   │   ├── ConceptViewerModal.tsx   # Detailed modal with 3 explanation tiers
│   │   │   ├── DailyChallengeBanner.tsx # Daily finance quiz challenge with XP
│   │   │   ├── LearningMap.tsx          # Visual node graph of financial concepts
│   │   │   ├── TryItSandbox.tsx         # 7 Interactive playable sandbox widgets
│   │   │   └── VisualDemoViewer.tsx     # 8 Animated SVG/CSS interactive demos
│   │   ├── graphics/
│   │   │   └── FinVeraGraphics.tsx      # Reusable vector badges & asset class illustrations
│   │   ├── layout/
│   │   │   ├── AppShell.tsx             # Main dashboard layout wrapper (Sidebar + Header)
│   │   │   ├── Header.tsx               # Top navigation bar with XP counter, streak, search
│   │   │   ├── Sidebar.tsx              # Desktop navigation sidebar with route indicators
│   │   │   ├── MobileNav.tsx            # Bottom navigation bar for mobile viewports
│   │   │   └── GlobalSearchModal.tsx    # Spotlight-style Cmd+K search across entire app
│   │   ├── lessons/
│   │   │   ├── CompletionModal.tsx      # Confetti celebration modal on lesson completion
│   │   │   ├── ExplainSimplyToggle.tsx  # 3-Way toggle (Technical / Simple / Analogy)
│   │   │   ├── InteractiveBudgetWidget.tsx # 50/30/20 interactive slider widget
│   │   │   ├── InteractiveNeedsVsWants.tsx # Drag/click item categorization widget
│   │   │   └── QuizComponent.tsx        # Multi-question quiz with instant explanations
│   │   ├── roadmap/
│   │   │   └── RoadmapLevelNode.tsx     # Curriculum tree node with lock/unlock states
│   │   └── simulator/
│   │       ├── HoldingsTable.tsx        # Portfolio holdings, buy prices, sell triggers
│   │       ├── PortfolioSummary.tsx     # Total net worth, cash vs invested breakdown
│   │       └── TradeModal.tsx           # Order ticket modal for buying/selling units
│   ├── context/
│   │   ├── UserStateContext.tsx         # Central application state (User, Progress, Portfolio)
│   │   └── AITutorContext.tsx           # Context-aware state for AI Tutor panel & prompt injection
│   ├── data/                            # Static curriculum, assets, and database seeds
│   │   ├── lessonsData.ts               # 36 Complete curriculum lessons across 6 levels
│   │   ├── glossaryData.ts              # 31 Playable concepts, demos, sandboxes, comparisons
│   │   ├── ageCurriculumData.ts         # 4 Cohort configs (13-17, 18-24, 25-34, 35+)
│   │   ├── mockAssetsData.ts            # 7 Simulated Indian market assets with prices
│   │   ├── missionsData.ts              # 13 Real-world money decision missions
│   │   ├── achievementsData.ts          # 12 Badges with XP rewards and icons
│   │   ├── healthData.ts                # 6 Financial health assessment diagnostic questions
│   │   ├── unlockRequirements.ts        # Progression rules for unlocking levels 1 to 6
│   │   └── initialDb.json               # Seed database for local JSON storage
│   ├── lib/
│   │   ├── auth.ts                      # JWT creation, cookie extraction, password hashing
│   │   ├── calculations.ts              # Mathematical formulas (Compound, SIP, EMI, Inflation)
│   │   ├── formatters.ts                # Indian numbering system formatters (₹, Lakhs, Crores)
│   │   ├── storage.ts                   # LocalStorage fallback sync helper
│   │   └── db/
│   │       └── index.ts                 # Dual-mode DB adapter (PostgreSQL + Local JSON fallback)
│   └── types/
│       └── index.ts                     # Core TypeScript type definitions & interfaces
├── package.json                         # Project dependencies and npm scripts
├── tsconfig.json                        # TypeScript compiler options
└── .env.example                         # Environment variables template
```

---

## 4. Complete Feature Breakdown

### 4.1 Multi-Method Authentication & Middleware
- **Path:** `src/app/login/page.tsx`, `src/proxy.ts`, `src/app/api/auth/*`
- **Supported Auth Flows:**
  1. **Mobile OTP Login:** Supports country codes (`+91`, `+1`, `+44`, `+971`, `+65`). In development/sandbox mode, the API returns `devOtp` for testing without SMS fees.
  2. **Email & Password:** Bcrypt-hashed password authentication with client & server-side validation.
  3. **1-Click Guest Access:** Instantly provisions a temporary user session so new evaluators can try the product without signing up.
  4. **OAuth Endpoints:** Google and Apple Sign-In handler endpoints prepared for production client IDs.
- **Route Protection Middleware (`src/proxy.ts`):** Protects routes (`/dashboard`, `/learn`, `/practice`, `/health`, `/achievements`, `/profile`, `/calculators`). Reads `finvera_session` or `moneywise_session` cookies and verifies JWT signatures via `jose`. Unauthenticated requests redirect to `/login?redirect=<path>`.

### 4.2 Personalized Onboarding System
- **Path:** `src/app/onboarding/page.tsx`
- **Steps:**
  1. **Age Cohort:** `13-17` (Students), `18-24` (Young Adults), `25-34` (Wealth Builders), `35+` (Life Planners).
  2. **Occupation:** Student, Working Professional, Entrepreneur, Other.
  3. **Current Knowledge Level:** Beginner, Intermediate, Advanced.
  4. **Primary Goals:** Budgeting, Investing, Mutual Funds, Tax Planning, Emergency Funds.
  5. **Risk Tolerance:** Cautious (FD/Debt), Balanced (Index/SIP), Growth (Equity/Stocks).
- **Outcome:** Dynamically customizes the curriculum roadmap, dashboard recommendations, and initial quiz difficulty.

### 4.3 Learner Dashboard
- **Path:** `src/app/dashboard/page.tsx`
- **Features:**
  - **Quick Stats:** Lessons completed counter, active day streak with flame icon, current XP, and title badge.
  - **Next Lesson Card:** Highlights the next uncompleted lesson with estimated reading time and direct continue button.
  - **Level Progress Bar:** Visual progress of the current level.
  - **Practice Portfolio Glance:** Cash vs invested capital allocation visual bar.
  - **Practical Tool Shortcuts:** Quick access to SIP, EMI, and Savings Goal calculators.
  - **Age-Tailored Focus Strip:** Dynamic advice based on user's age cohort.
  - **Ask Vera Quick Prompts:** One-click prefilled prompts to start a conversation with the AI tutor.

### 4.4 6-Level Interactive Curriculum & Lesson Player
- **Paths:** `src/app/learn/page.tsx`, `src/app/learn/[lessonId]/page.tsx`, `src/data/lessonsData.ts`
- **36 Lessons Across 6 Progression Tiers:**
  - **Level 1: Money Foundations** (Budgeting, Needs vs Wants, Income & Expense Tracking, Power of Saving)
  - **Level 2: Banking & Everyday Finance** (Savings vs Current Accounts, UPI Safety, Banking Fees, Emergency Fund)
  - **Level 3: Credit & Borrowing** (CIBIL Scores, Credit Cards, Good vs Bad Debt, Loan Traps & EMIs)
  - **Level 4: Investing Essentials** (Inflation, Compounding Magic, Risk vs Reward, Asset Classes)
  - **Level 5: Mutual Funds & Markets** (What is a Mutual Fund, SIP vs Lumpsum, Stock Market Basics, Index Funds)
  - **Level 6: Advanced Wealth & Strategy** (Tax Optimization, Insurance Essentials, Asset Allocation, Financial Independence)
- **Gamified Lesson Player Components:**
  - **Explain Simply 3-Way Toggle:** Allows learners to toggle between *Technical Definition*, *Plain English*, and *Real-World Analogy*.
  - **Micro-Interactions Flow:**
    - `DecisionCard`: Rapid binary financial decisions.
    - `ScenarioSimulation`: Multi-stage interactive choices.
    - `QuickFire`: 30-second rapid-fire knowledge challenge.
    - `BossChallenge`: High-stakes end-of-lesson mastery questions.
  - **Interactive Lesson Widgets:** Embedded `InteractiveNeedsVsWants` sorter and `InteractiveBudgetWidget` 50/30/20 slider.
  - **End-of-Lesson Quiz:** 3 scenario questions with immediate explanatory feedback, rewarding XP on pass.
  - **Celebration Modal:** Triggers `canvas-confetti` when lessons are completed.

### 4.5 Simulated Investment Playground & Trade Engine
- **Path:** `src/app/practice/page.tsx`, `src/components/simulator/*`, `src/app/api/trade/route.ts`
- **Features:**
  - **Starting Capital:** ₹1,00,000 in virtual cash for every learner.
  - **Indian Asset Catalog:** 7 realistic assets:
    1. `NIFTY_BEES` (Nifty 50 Index ETF)
    2. `BLUECHIP_EQ` (Large Cap Equity Fund)
    3. `MIDCAP_OPP` (Midcap Growth Opportunities Fund)
    4. `GOLDBEES` (Sovereign Gold ETF)
    5. `GOV_BOND` (Government Securities Bond Fund)
    6. `TECH_ETF` (Digital India Tech ETF)
    7. `FLEXICAP` (Diversified Flexi Cap Mutual Fund)
  - **Execution Engine:** Live buy and sell modal with cash verification, average purchase price computation, and transaction history tracking.
  - **Mini Sparklines:** 7-point visual SVG price history charts for each asset.

### 4.6 Money Missions
- **Path:** `src/app/practice/missions/page.tsx`, `src/data/missionsData.ts`
- **13 Interactive Financial Dilemmas:** Real-world scenarios (e.g. *"Should you prepay your education loan or invest in an equity SIP?"*, *"Handling an unexpected medical bill without an emergency fund"*).
- **Educational Feedback:** Explains the pros and cons of each decision and awards XP for optimal choices.

### 4.7 5-Suite Financial Calculators
- **Path:** `src/app/calculators/page.tsx`, `src/lib/calculations.ts`, `src/components/calculators/*`
- **Calculators:**
  1. **Compound Growth Calculator:** Monthly compounding calculation with recurring monthly additions and year-by-year SVG area charts.
  2. **Monthly SIP Calculator:** Standard mutual fund SIP calculation with total invested vs estimated wealth gain.
  3. **Inflation Calculator:** Calculates future purchasing power erosion over 1–30 years.
  4. **Loan EMI Calculator:** Amortization calculation showing monthly EMI, total interest, and total payable amount.
  5. **Savings Goal Calculator:** Computes monthly savings required to reach a specific financial target by a target deadline.

### 4.8 Interactive Visual Glossary & Sandboxes
- **Path:** `src/app/glossary/page.tsx`, `src/data/glossaryData.ts`, `src/components/glossary/*`
- **Features:**
  - **31 FinVera Concepts across 8 Categories:** Money Basics, Banking, Credit, Investing, Markets, Risk, Taxes, Wealth.
  - **8 Animated Visual Demos (`VisualDemoViewer`):**
    - Inflation eroding money over time
    - Compound growth hockey stick curve
    - Asset diversification balance scale
    - Stock ownership pie
    - SIP rupee-cost averaging
    - RBI Repo Rate effect on loans
    - Bull vs Bear market indicator
    - CIBIL score meter
  - **7 Playable Sandboxes (`TryItSandbox`):**
    - Inflation purchasing power slider
    - Compounding time machine
    - Risk & Diversification basket
    - SIP goal builder
    - RBI interest rate impact toggle
    - CIBIL credit score simulator
    - 50/30/20 budget allocator
  - **Concept Showdown (`ComparisonSection`):** Head-to-head comparisons (SIP vs Lumpsum, Credit Card vs Debit Card, FD vs Mutual Fund, Term vs Whole Life Insurance).
  - **Daily Finance Challenge:** New daily question with XP rewards.

### 4.9 Financial Health Assessment
- **Path:** `src/app/health/page.tsx`, `src/data/healthData.ts`, `src/app/api/health/route.ts`
- **Features:**
  - 6 diagnostic questions measuring:
    1. Emergency Savings Cushion
    2. Debt & EMI Burden
    3. Monthly Budgeting Discipline
    4. Long-term Investing Habit
    5. Insurance Protection
    6. Financial Literacy & Knowledge
  - Produces an overall Financial Health Score (0–100) and categorized feedback with recommended lessons.

### 4.10 Gamification, Streaks, XP & Achievements
- **Path:** `src/app/achievements/page.tsx`, `src/data/achievementsData.ts`, `src/context/UserStateContext.tsx`
- **XP & Level Progression:**
  - `0 - 249 XP`: Money Beginner
  - `250 - 699 XP`: Money Explorer
  - `700 - 1,499 XP`: Finance Learner
  - `1,500 - 2,799 XP`: Investing Explorer
  - `2,800 - 4,499 XP`: FinVera Pro
  - `4,500+ XP`: Wealth Builder
- **12 Badges:** First Lesson, 3-Day Streak, Calculator Explorer, First Virtual Trade, Quiz Master, Health Certified, and more.
- **Combo Multipliers:** Consecutive correct answers award combo streak multipliers in `QuickFire` and quiz modes.

### 4.11 AI Financial Tutor ("Vera")
- **Path:** `src/app/api/tutor/route.ts`, `src/components/ai/AIChatPanel.tsx`, `src/components/ai/AITutorButton.tsx`
- **Features:**
  - **Global Floating Widget:** Accessible from any page via floating button or header.
  - **Context-Aware Prompting:** Automatically detects and forwards current page, active lesson, and topic to Gemini so responses are immediately relevant.
  - **Streaming Responses:** Streams tokens via `ReadableStream` for ~300ms first-token latency.
  - **Rate Limiting:** In-memory sliding window IP rate limiter (20 requests per minute).
  - **Guardrails System Prompt:** Strictly enforces financial education scope, refuses speculative buy/sell advice, prevents prompt injection, and uses relatable Indian examples (₹, SIP, FD).

### 4.12 User Profile & Cohort Switching
- **Path:** `src/app/profile/page.tsx`
- **Features:**
  - View account credentials and registration date.
  - Dynamically switch Age Group cohort anytime (immediately updates recommended curriculum).
  - Reset data option to clear all simulated portfolios and restart lessons.

---

## 5. State Management & Data Architecture

### 5.1 Dual-Engine Database Architecture (Postgres + JSON)
The data layer in `src/lib/db/index.ts` automatically switches storage depending on the environment:

```text
                  ┌───────────────────────────────────────────────┐
                  │           src/lib/db/index.ts                 │
                  └──────────────────────┬────────────────────────┘
                                         │
             ┌───────────────────────────┴───────────────────────────┐
             │                                                       │
  [DATABASE_URL Set?]                                     [DATABASE_URL Missing?]
             ▼                                                       ▼
┌─────────────────────────┐                             ┌─────────────────────────┐
│     PostgreSQL Pool     │                             │ Local JSON Database     │
│  - production RDS / Supabase                          │  - local: .data/finvera_db.json
│  - connection pooled pg                               │  - serverless: /tmp/finvera_data/
│  - raw parameterized queries                          │  - seeded from initialDb.json
└─────────────────────────┘                             └─────────────────────────┘
```

**Benefits:**
- Teammates can clone the repo and run `npm run dev` immediately without installing PostgreSQL.
- Production deployments can simply add a `DATABASE_URL` environment variable to switch to PostgreSQL.

### 5.2 Client Context & Optimistic State Sync
- **`UserStateContext.tsx`**: Centralizes `profile`, `progress`, `portfolio`, and `healthScores`.
  - On mount, calls `/api/auth/me` to fetch server-persisted user state.
  - Falls back to `localStorage` via `src/lib/storage.ts` if offline or during guest sessions.
  - Exposes mutation actions: `completeLesson`, `completeMission`, `exploreCalculator`, `buyAsset`, `sellAsset`, `setHealthScore`, `awardGlossaryXp`, and `addMicroXp`.
- **`AITutorContext.tsx`**: Tracks the user's active page and lesson ID to ground AI responses.

---

## 6. API Endpoints Reference

| Method | Endpoint | Description | Request Body | Auth Required |
| :--- | :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/signup` | Register new user account | `{ email, password, name, ageGroup, occupation }` | No |
| `POST` | `/api/auth/login` | Authenticate with email/password | `{ email, password }` | No |
| `POST` | `/api/auth/guest` | Issue instant temporary guest JWT | None | No |
| `POST` | `/api/auth/otp/send` | Request 6-digit phone OTP | `{ phone: "+91XXXXXXXXXX" }` | No |
| `POST` | `/api/auth/otp/verify` | Verify OTP & issue session JWT | `{ phone, code }` | No |
| `POST` | `/api/auth/oauth/google` | Google OAuth authentication | `{ credential, email, name, avatar }` | No |
| `POST` | `/api/auth/oauth/apple` | Apple Sign-In handler | `{ idToken, user }` | No |
| `POST` | `/api/auth/logout` | Clear session cookie | None | Yes |
| `GET` | `/api/auth/me` | Fetch active user profile, progress & portfolio | None | Yes |
| `POST` | `/api/profile` | Update profile preferences or cohort | `{ name?, ageGroup?, occupation?, riskComfort? }` | Yes |
| `POST` | `/api/progress` | Sync XP, completed lessons, achievements | `{ xp, completedLessonIds, achievements, ... }` | Yes |
| `POST` | `/api/trade` | Execute simulated buy/sell trade | `{ assetId, symbol, name, type, units, price }` | Yes |
| `POST` | `/api/health` | Save financial health assessment score | `{ scores, overallScore }` | Yes |
| `POST` | `/api/tutor` | Stream Gemini AI response | `{ messages: [{ role, content }], context: {...} }` | No (Rate Limited) |

---

## 7. Design System & Neo-Brutalist Styling

FinVera uses a **tactile Neo-Brutalist design language** built with Tailwind CSS v4 and custom design tokens in `src/app/globals.css`.

### Core Color Palette
- **Lime Accent:** `--lime` (`#70E000`) / `--lime-light` (`#F0FDD4`)
- **Blue Accent:** `--blue` (`#6C8CFF`) / `--blue-light` (`#EEF2FF`)
- **Yellow Accent:** `--yellow` (`#FFD84D`) / `--yellow-light` (`#FFF9E0`)
- **Coral Accent:** `--coral` (`#FF6B6B`) / `--coral-light` (`#FFEBEB`)
- **Lavender Accent:** `--lavender` (`#B99CFF`) / `--lavender-light` (`#F5F0FF`)
- **Mint Accent:** `--mint` (`#A8F0D0`) / `--mint-light` (`#EBFBF4`)
- **Base Background:** `--bg` (`#F8F8F3`)
- **Ink / Text:** `--ink` (`#171717`)

### Component Classes
- **`.nb-card`**: Solid white surface, `2px solid #171717`, `4px 4px 0px #171717` hard offset shadow, `12px` border radius.
- **`.nb-card-interactive`**: Card with hover lift (`translate(-2px, -2px)`) and pressed states.
- **`.nb-btn` & `.nb-btn-primary`**: Bold tactile buttons with `font-space-grotesk`, uppercase labels, and responsive click offset.
- **`.nb-tag` / `.nb-sticker`**: Distinct badges for level tags, asset types, and status indicators.

---

## 8. Environment Setup & Running Locally

### Prerequisites
- **Node.js:** v18+ or v20+ recommended (v26 tested and compatible)
- **Package Manager:** `npm` (included with Node.js)

### Step 1: Install Dependencies
Open terminal in the project directory:
```bash
cd FInVera/FInVera
npm install
```

### Step 2: Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
# Google Gemini API Key (Required for AI Tutor Vera)
# Get a free key at: https://aistudio.google.com
GEMINI_API_KEY=your_gemini_api_key_here

# Model Override (optional, defaults to gemini-3.5-flash-lite)
GEMINI_MODEL=gemini-3.5-flash-lite

# Auth Secret for JWT signing (Required in production, dev fallback provided)
JWT_SECRET=finvera_super_secret_jwt_key_random_string_12345
NEXTAUTH_SECRET=finvera_super_secret_jwt_key_random_string_12345

# Database URL (Optional: If omitted, local JSON database is used automatically)
DATABASE_URL=
```

### Step 3: Run the Development Server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Step 4: Run Type Check & Verification
```bash
npm run typecheck
```
Ensures zero TypeScript compiler errors.

---

## 9. Database Schema Reference

When connecting to PostgreSQL via `DATABASE_URL`, execute the following schema:

```sql
-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(64) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  age_group VARCHAR(32) NOT NULL DEFAULT '18-24',
  occupation VARCHAR(64) NOT NULL DEFAULT 'student',
  knowledge_level VARCHAR(32) NOT NULL DEFAULT 'beginner',
  learning_goals JSONB NOT NULL DEFAULT '[]',
  risk_comfort VARCHAR(32) NOT NULL DEFAULT 'balanced',
  onboarded BOOLEAN NOT NULL DEFAULT false,
  phone VARCHAR(32),
  auth_provider VARCHAR(32) DEFAULT 'local',
  oauth_id VARCHAR(255),
  avatar TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. User Progress Table
CREATE TABLE IF NOT EXISTS user_progress (
  user_id VARCHAR(64) PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  xp INTEGER NOT NULL DEFAULT 0,
  level_title VARCHAR(64) NOT NULL DEFAULT 'Money Beginner',
  streak_days INTEGER NOT NULL DEFAULT 1,
  last_active_date DATE NOT NULL DEFAULT CURRENT_DATE,
  completed_lesson_ids JSONB NOT NULL DEFAULT '[]',
  unlocked_levels JSONB NOT NULL DEFAULT '[1]',
  completed_missions JSONB NOT NULL DEFAULT '[]',
  explored_calculators JSONB NOT NULL DEFAULT '[]',
  achievements JSONB NOT NULL DEFAULT '[]',
  weekly_activity JSONB NOT NULL DEFAULT '[false, false, false, false, false, false, false]',
  combo_count INTEGER NOT NULL DEFAULT 0,
  ai_interactions INTEGER NOT NULL DEFAULT 0,
  daily_quests JSONB NOT NULL DEFAULT '[]',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Simulated Portfolios Table
CREATE TABLE IF NOT EXISTS simulated_portfolios (
  user_id VARCHAR(64) PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  virtual_cash NUMERIC(15, 2) NOT NULL DEFAULT 100000.00,
  holdings JSONB NOT NULL DEFAULT '{}',
  transactions JSONB NOT NULL DEFAULT '[]',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Financial Health Quiz Answers Table
CREATE TABLE IF NOT EXISTS health_quiz_answers (
  user_id VARCHAR(64) PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  scores JSONB NOT NULL DEFAULT '{}',
  overall_score INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Mobile OTPs Table
CREATE TABLE IF NOT EXISTS otps (
  phone VARCHAR(32) PRIMARY KEY,
  code VARCHAR(16) NOT NULL,
  expires_at BIGINT NOT NULL
);
```

---

## 10. Recommended Next Steps & Roadmap for Teammate

Here are high-impact enhancement areas ready for development:

1. **Live Indian Market Data Integration:**
   - Currently, `SIMULATED_ASSETS` in `src/data/mockAssetsData.ts` uses realistic static prices.
   - *Next Step:* Integrate a live market quote API (e.g. Yahoo Finance or AlphaVantage) to fetch real-time NIFTY 50 and Gold ETF quotes during trading hours.

2. **SMS Gateway Integration for Phone OTP:**
   - Currently, `src/app/api/auth/otp/send/route.ts` provides a `devOtp` for development.
   - *Next Step:* Connect Twilio, Fast2SMS, or MSG91 to dispatch real SMS messages in production.

3. **Multiplayer Leaderboards & Peer Challenges:**
   - Implement a global leaderboard component ranking learners by weekly XP and streak maintenance.

4. **Progressive Web App (PWA) Offline Support:**
   - Add a Web App Manifest and service worker to allow young learners to install FinVera on Android/iOS devices for offline learning.

5. **Certificate Generation:**
   - Allow users who complete all 6 levels to download a customized, verifiable PDF certificate of financial literacy.

---

*Document prepared for developer onboarding and codebase handover. All core features verified and compiling with zero errors.*
