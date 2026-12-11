-- Apply to PostgreSQL before running Review III code.
-- The local JSON adapter requires no migration.
ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS quiz_attempts JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS combo_count INTEGER NOT NULL DEFAULT 0;
ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS ai_interactions INTEGER NOT NULL DEFAULT 0;
ALTER TABLE user_progress ADD COLUMN IF NOT EXISTS daily_quests JSONB NOT NULL DEFAULT '[]'::jsonb;
