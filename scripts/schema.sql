BEGIN;

CREATE TABLE IF NOT EXISTS users (
  id text PRIMARY KEY,
  email text NOT NULL,
  password_hash text NOT NULL DEFAULT '',
  name text NOT NULL,
  age_group text NOT NULL,
  occupation text NOT NULL,
  knowledge_level text NOT NULL,
  learning_goals text[] NOT NULL DEFAULT '{}',
  risk_comfort text NOT NULL,
  onboarded boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  phone text,
  auth_provider text,
  oauth_id text,
  avatar text
);
CREATE UNIQUE INDEX IF NOT EXISTS users_email_unique ON users (lower(email));

CREATE TABLE IF NOT EXISTS user_progress (
  user_id text PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  xp integer NOT NULL DEFAULT 0,
  level_title text NOT NULL DEFAULT 'Money Beginner',
  streak_days integer NOT NULL DEFAULT 0,
  last_active_date text NOT NULL DEFAULT '',
  completed_lessons text[] NOT NULL DEFAULT '{}',
  unlocked_levels integer[] NOT NULL DEFAULT '{1}',
  completed_missions text[] NOT NULL DEFAULT '{}',
  explored_calculators text[] NOT NULL DEFAULT '{}',
  achievements text[] NOT NULL DEFAULT '{}',
  weekly_activity boolean[] NOT NULL DEFAULT '{false,false,false,false,false,false,false}',
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS simulated_portfolios (
  user_id text PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  virtual_cash double precision NOT NULL DEFAULT 100000,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS portfolio_holdings (
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  asset_id text NOT NULL,
  units double precision NOT NULL,
  avg_buy_price double precision NOT NULL,
  total_invested double precision NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, asset_id)
);

CREATE TABLE IF NOT EXISTS simulated_transactions (
  id text PRIMARY KEY,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  asset_id text NOT NULL,
  asset_symbol text NOT NULL,
  asset_name text NOT NULL,
  type text NOT NULL CHECK (type IN ('BUY', 'SELL')),
  units double precision NOT NULL,
  price double precision NOT NULL,
  total_amount double precision NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS simulated_transactions_user_date ON simulated_transactions (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS money_health_scores (
  user_id text PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  scores jsonb NOT NULL DEFAULT '{}',
  overall_score double precision NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);

COMMIT;
