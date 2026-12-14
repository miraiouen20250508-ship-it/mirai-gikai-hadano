import Image from "next/image";
import { SessionTabs } from "@/components/session-tabs";
import { DISCLAIMER, SITE_NAME } from "@/config/site";
import { getSiteData } from "@/data/loader";

export default async function HomePage() {
  const data = await getSiteData();
  return (
    <>
      <section className="hero">
        <h1>{SITE_NAME}</h1>
        <p className="hero-lead">
          {data.fiscalYearLabel}の各会期（定例会・臨時会）について、議案・審議結果と
          一般質問を、公式資料をもとに会期ごとにまとめています。
        </p>
        <p className="disclaimer">{DISCLAIMER}</p>
        <figure className="hero-figure">
          <Image
            src="/img/hero_background.png"
            alt="水無川と田園、丹沢の山並みを描いた生成AI画像"
            width={1600}
            height={533}
            priority
          />
          <figcaption>
            水無川と田園、丹沢・大山の山並みのイメージ。AIが生成した画像です（実写ではありません）。
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="year-overview-heading">
        <h2 id="year-overview-heading">{data.fiscalYearLabel}の流れ</h2>
        {data.yearOverview.split("\n").map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </section>

      <section id="sessions" aria-labelledby="sessions-heading">
        <h2 id="sessions-heading">会期ごとの議案・一般質問</h2>
        <p>
          タブで会議を切り替えて見られます。議案をクリックすると、その議案だけの
          ページが開きます。まだ開かれていない会議は開催予定としてのみ触れ、
          資料は入れていません。
        </p>
        <SessionTabs sessions={data.sessions} />
      </section>

      <section id="members" aria-labelledby="members-heading">
        <h2 id="members-heading">議員名簿</h2>
        {data.memberNote ? <p>{data.memberNote}</p> : null}
        <ul className="member-grid">
          {data.members.map((member) => (
            <li key={member.name} className="member-card">
              <span className="member-name">{member.name}</span>
              {member.role ? (
                <span className="member-role">{member.role}</span>
              ) : null}
              {member.faction ? (
                <span className="member-faction">{member.faction}</span>
              ) : null}
              {member.note ? (
                <span className="member-note">{member.note}</span>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="sources-heading">
        <h2 id="sources-heading">出典</h2>
        <ul>
          {data.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url}>{source.label}</a>
            </li>
          ))}
        </ul>
        <p>
          公式サイトに載っていない賛否や問答は推測で書いていません。
          議員ごとの賛否ははだの議会だよりに公式公表されているため、確認できた範囲で賛否数を載せ、討論・質疑と結果からも意見の分かれを追える形にしています。
        </p>
      </section>
    </>
  );
}
