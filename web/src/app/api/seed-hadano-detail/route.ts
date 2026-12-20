import { neon } from "@neondatabase/serverless";
import seed from "@/data/seed.json";
import type { SiteData } from "@/data/types";

export const dynamic = "force-dynamic";

// 一時的なNeon投入用エンドポイント（投入後に削除する）
const TOKEN = "437fdf49ee652f20f616b5975a702f1ce886fb729761629e";

export async function POST(request: Request) {
  if (request.headers.get("x-seed-token") !== TOKEN) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return Response.json({ error: "no database" }, { status: 500 });
  }
  const data = seed as unknown as SiteData;
  const sql = neon(databaseUrl);
  await sql`
    INSERT INTO site_data (id, data, updated_at)
    VALUES ('hadano', ${JSON.stringify(data)}::jsonb, now())
    ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()
  `;
  let count = 0;
  for (const session of data.sessions) {
    for (const bill of session.bills) {
      await sql`
        INSERT INTO bills (id, session_id, number, title, result, summary,
          discussion, detail, detail_status, source_url, updated_at)
        VALUES (${bill.id}, ${session.id}, ${bill.number}, ${bill.title},
          ${bill.result ?? ""}, ${bill.summary ?? null},
          ${bill.discussion ?? null}, ${bill.detail ?? null},
          ${bill.detailStatus ?? "pending"}, ${bill.sourceUrl ?? null}, now())
        ON CONFLICT (id) DO UPDATE SET
          session_id = EXCLUDED.session_id, number = EXCLUDED.number,
          title = EXCLUDED.title, result = EXCLUDED.result,
          summary = EXCLUDED.summary, discussion = EXCLUDED.discussion,
          detail = EXCLUDED.detail, detail_status = EXCLUDED.detail_status,
          source_url = EXCLUDED.source_url, updated_at = now()
      `;
      count++;
    }
  }
  const billsCount = (await sql`
    SELECT detail_status, count(*)::int AS c FROM bills GROUP BY detail_status
  `) as { detail_status: string; c: number }[];
  const siteCount = (await sql`
    SELECT b->>'detailStatus' AS status, count(*)::int AS c
    FROM site_data, jsonb_array_elements(data->'sessions') s,
      jsonb_array_elements(COALESCE(s->'bills', '[]'::jsonb)) b
    WHERE site_data.id = 'hadano' GROUP BY 1
  `) as { status: string; c: number }[];
  return Response.json({ seeded: count, billsCount, siteCount });
}
