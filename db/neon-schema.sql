-- みらい議会＠秦野市 Neon スキーマ
-- Neon プロジェクトは自治体ごとに分離し、リージョンは Singapore を選ぶ。
-- 接続文字列は Vercel の環境変数 DATABASE_URL にだけ入れ、コードや
-- チャットには書かない。
--
-- site_data: サイト全体データ（会期・議案・一般質問・議員名簿）の正。
-- bills: 議案ごとの詳しい版の整備状況を追跡する（週20件目安で追加）。

CREATE TABLE IF NOT EXISTS site_data (
  id TEXT PRIMARY KEY,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bills (
  id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL,
  number TEXT NOT NULL,
  title TEXT NOT NULL,
  result TEXT NOT NULL DEFAULT '',
  summary TEXT,
  discussion TEXT,
  -- 詳しい版: 本文と整備状況（ready / pending）
  detail TEXT,
  detail_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (detail_status IN ('ready', 'pending')),
  source_url TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS bills_detail_status_idx
  ON bills (detail_status);
CREATE INDEX IF NOT EXISTS bills_session_idx
  ON bills (session_id);
