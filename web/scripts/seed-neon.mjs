/**
 * Neon へシードデータを投入するスクリプト。
 *
 * 使い方（DATABASE_URL は環境変数で渡す。コードやチャットに書かない）:
 *   DATABASE_URL=... pnpm db:seed:neon
 *
 * Neon プロジェクトは自治体ごとに分離し、リージョンは Singapore。
 * Vercel 側にも同じ接続文字列を環境変数 DATABASE_URL として登録する。
 */
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { neon } from "@neondatabase/serverless";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error(
    "DATABASE_URL が未設定です。Neon の接続文字列を環境変数で渡してください。"
  );
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const schema = await readFile(join(here, "..", "..", "db", "neon-schema.sql"), "utf8");
const seed = JSON.parse(
  await readFile(join(here, "..", "src", "data", "seed.json"), "utf8")
);

const sql = neon(databaseUrl);

// スキーマ適用（文ごとに実行）
for (const statement of schema.split(";")) {
  const trimmed = statement.trim();
  if (trimmed) await sql.query(trimmed);
}

// サイト全体データ
await sql`
  INSERT INTO site_data (id, data, updated_at)
  VALUES ('hadano', ${JSON.stringify(seed)}::jsonb, now())
  ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()
`;

// 議案テーブル（詳しい版の整備状況追跡用）
let count = 0;
for (const session of seed.sessions) {
  for (const bill of session.bills) {
    await sql`
      INSERT INTO bills (id, session_id, number, title, result, summary,
        discussion, detail, detail_status, source_url, updated_at)
      VALUES (${bill.id}, ${session.id}, ${bill.number}, ${bill.title},
        ${bill.result ?? ""}, ${bill.summary ?? null},
        ${bill.discussion ?? null}, ${bill.detail ?? null},
        ${bill.detailStatus ?? "pending"}, ${bill.sourceUrl ?? null}, now())
      ON CONFLICT (id) DO UPDATE SET
        session_id = EXCLUDED.session_id,
        number = EXCLUDED.number,
        title = EXCLUDED.title,
        result = EXCLUDED.result,
        summary = EXCLUDED.summary,
        discussion = EXCLUDED.discussion,
        detail = EXCLUDED.detail,
        detail_status = EXCLUDED.detail_status,
        source_url = EXCLUDED.source_url,
        updated_at = now()
    `;
    count++;
  }
}

console.log(`Neon へ投入しました: site_data 1件、bills ${count}件`);
