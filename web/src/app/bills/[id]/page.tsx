import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllBillIds, getBill } from "@/data/loader";

export async function generateStaticParams() {
  const ids = await getAllBillIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const found = await getBill(id);
  if (!found) return { title: "議案が見つかりません" };
  return {
    title: `${found.bill.number} ${found.bill.title}`,
    description: found.bill.summary ?? found.bill.title,
  };
}

export default async function BillPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const found = await getBill(id);
  if (!found) notFound();
  const { session, bill } = found;

  return (
    <article>
      <p>
        <Link href="/#sessions">← 会議ごとの議案一覧へ戻る</Link>
      </p>
      <p className="bill-session">
        {session.name}
        {session.startDate
          ? `（${session.startDate}${session.endDate ? `〜${session.endDate}` : ""}）`
          : ""}
      </p>
      <h1>
        {bill.number} {bill.title}
      </h1>
      <dl className="bill-meta">
        <div>
          <dt>審議結果</dt>
          <dd>
            {bill.result || "結果未公表"}
            {bill.vote ? `（${bill.vote}）` : ""}
          </dd>
        </div>
      </dl>

      <section aria-labelledby="summary-heading">
        <h2 id="summary-heading">やさしい版</h2>
        {bill.summary ? (
          bill.summary.split("\n").map((p, i) => <p key={i}>{p}</p>)
        ) : (
          <p>要約は準備中です。公式資料で内容をご確認ください。</p>
        )}
      </section>

      {bill.discussion ? (
        <section aria-labelledby="discussion-heading">
          <h2 id="discussion-heading">議事で読む（質疑・討論）</h2>
          {bill.discussion.split("\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>
      ) : null}

      <section aria-labelledby="detail-heading">
        <h2 id="detail-heading">詳しい版</h2>
        {bill.detailStatus === "ready" && bill.detail ? (
          bill.detail.split("\n").map((p, i) => <p key={i}>{p}</p>)
        ) : (
          <p>
            詳しい版は準備中です。週に少しずつ（目安20件）追加していきます。
          </p>
        )}
      </section>

      {bill.sourceUrl ? (
        <p className="source-link">
          出典：<a href={bill.sourceUrl}>秦野市議会 公式資料</a>
        </p>
      ) : null}
      <p className="section-note">
        公式サイトに載っていない賛否や問答は推測で書いていません。
      </p>
    </article>
  );
}
