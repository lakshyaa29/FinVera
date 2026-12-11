# FinVera

An interactive financial learning app built with Next.js, React, and PostgreSQL.

## Local development

Run `npm ci` and `npm run dev`. Without a database URL, development data is stored in the ignored `.data` directory.

## Vercel deployment

Import this GitHub repository into Vercel with the Next.js preset and repository root as the root directory. Use `npm ci` for installation and `npm run build` for builds.

Connect the Neon Free database and configure a private `JWT_SECRET` environment variable for production and preview. The app accepts `DATABASE_URL` or `POSTGRES_URL`. Keep secrets in Vercel and ignored local environment files.

Pull development environment variables with `vercel env pull .env.local`, then run `npm run db:migrate` once to create the tables. The migration is idempotent. Accounts, progress, portfolios, and assessment results are saved in PostgreSQL; hosted deployments never fall back to local files.

Email/password signup and guest access are available in production. Simulated SMS, Google, and Apple sign-in endpoints are disabled in production until real identity verification is implemented.

Pushes to `main` deploy automatically through the Vercel GitHub integration.

## Validation

Run `npm run typecheck` and `npm run build`.
