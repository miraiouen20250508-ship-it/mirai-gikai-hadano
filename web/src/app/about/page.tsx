import type { Metadata } from "next";
import { EXTERNAL_LINKS } from "@/config/external-links";
import { DISCLAIMER, SITE_NAME } from "@/config/site";

export const metadata: Metadata = { title: "このサイトについて" };

export default function AboutPage() {
  return (
    <article>
      <h1>このサイトについて</h1>
      <p>
        「{SITE_NAME}」は、秦野市議会公式サイトの資料をもとに、
        個人が非公式に運営するサイトです。{DISCLAIMER}
      </p>
      <h2>掲載内容</h2>
      <p>
        令和8年の全会期（定例会と臨時会）について、議案一覧・審議結果・
        一般質問・議員名簿を掲載しています。議案の要約だけでなく、会議録や
        議会だよりの議事要旨をもとに、何が問われ、どう答弁され、どこで
        意見が分かれたかが分かるようにまとめています。公式サイトに
        載っていない賛否や問答は推測で書いていません。
      </p>
      <h2>AI機能について</h2>
      <p>
        AIインタビュー・AIチャット等のAI機能は提供していません。
        トップ画像は生成AIで作成したイメージで、実写ではありません。
      </p>
      <h2>更新について</h2>
      <p>
        毎週公式サイトを確認し、議案一覧・審議結果・一般質問・
        議会だより（または会議録の議事要旨）がそろった場合に更新します。
        確認の際は掲載済みの内容も公式資料と照らし合わせ、間違いが
        見つかれば修正します。議案の「詳しい版」は週に少しずつ
        （目安20件）追加します。
      </p>
      <h2>誤りの報告・よくある質問</h2>
      <p>
        誤りを見つけた場合は、このサイトのリポジトリの
        <a href={EXTERNAL_LINKS.REPORT}>GitHub Issues</a>
        へご報告ください。よくある質問への回答は本ページに集約しています。
      </p>
      <h2>出典と派生元</h2>
      <p>
        資料の出典は
        <a href={EXTERNAL_LINKS.OFFICIAL_COUNCIL}>秦野市議会 公式サイト</a>
        です。本サイトはオープンソースの
        <a href={EXTERNAL_LINKS.UPSTREAM_REPO}>みらい議会</a>
        （フォーク元）を改変したもので、本家の
        <a href={EXTERNAL_LINKS.UPSTREAM_SITE}>みらい議会</a>
        とは別のサイトです。改変後のソースコードは
        <a href={EXTERNAL_LINKS.GITHUB_REPO}>このサイトのリポジトリ</a>
        で公開しています（AGPL-3.0）。
      </p>
    </article>
  );
}
