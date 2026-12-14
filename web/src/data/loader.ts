import seed from "./seed.json";
import type { SiteData } from "./types";

/**
 * データ取得。
 *
 * 正のデータベースは Neon（自治体ごとにプロジェクトを分離、リージョンは
 * Singapore）。接続文字列は Vercel の環境変数 DATABASE_URL にだけ入れる。
 *
 * DATABASE_URL が未設定、または Neon への接続に失敗した場合は、同梱の
 * シードデータ（seed.json）にフォールバックし、ビルド・表示が壊れない
 * ようにする。Neon への投入は scripts/seed-neon.mjs が行う。
 */
const seedData = seed as unknown as SiteData;

let cached: SiteData | null = null;

export async function getSiteData(): Promise<SiteData> {
  if (cached) return cached;
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    cached = seedData;
    return cached;
  }
  try {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(databaseUrl);
    const rows = (await sql`
      SELECT data FROM site_data WHERE id = 'hadano' LIMIT 1
    `) as { data: SiteData }[];
    if (rows.length > 0 && rows[0].data?.sessions) {
      cached = rows[0].data;
      return cached;
    }
  } catch {
    // Neon 未投入・接続失敗時はシードにフォールバックする
  }
  cached = seedData;
  return cached;
}

export async function getBill(id: string) {
  const data = await getSiteData();
  for (const session of data.sessions) {
    const bill = session.bills.find((b) => b.id === id);
    if (bill) return { session, bill };
  }
  return null;
}

export async function getAllBillIds(): Promise<string[]> {
  const data = await getSiteData();
  return data.sessions.flatMap((s) => s.bills.map((b) => b.id));
}
