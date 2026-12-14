import type { Metadata } from "next";
import { EXTERNAL_LINKS } from "@/config/external-links";
import { DISCLAIMER, SITE_NAME } from "@/config/site";

export const metadata: Metadata = { title: "利用規約" };

export default function TermsPage() {
  return (
    <article>
      <h1>利用規約</h1>
      <p>
        本規約は、個人が非公式に運営する「{SITE_NAME}」（以下「本サイト」）の
        利用条件を定めるものです。{DISCLAIMER}
      </p>
      <h2>1. 掲載内容について</h2>
      <p>
        本サイトの掲載内容は、秦野市議会公式サイト等の公式資料をもとにした
        要約・整理です。内容の正確さ・完全性は保証しません。公式な情報は
        公式資料が優先しますので、重要な判断の際は必ず公式資料をご確認ください。
      </p>
      <h2>2. AI機能について</h2>
      <p>
        本サイトはAIインタビュー・AIチャット等のAI機能を提供していません。
        そのため、AIインタビューで取得したデータの利用に関する規約も
        本サイトには適用されません。トップ画像は生成AIで作成した
        イメージであり、実写ではありません。
      </p>
      <h2>3. 知的財産・ソースコード</h2>
      <p>
        本サイトのソースコードは AGPL-3.0 のもとで
        <a href={EXTERNAL_LINKS.GITHUB_REPO}>このサイトのリポジトリ</a>
        に公開しています。公式資料の著作権は各権利者に帰属します。
      </p>
      <h2>4. 禁止事項</h2>
      <p>
        本サイトの運営を妨げる行為、法令に違反する行為を禁止します。
      </p>
      <h2>5. 免責</h2>
      <p>
        本サイトの利用により生じた損害について、運営者は責任を負いません。
        本サイトは政党・議会・行政機関の公式見解を示すものではありません。
      </p>
      <h2>6. 誤りの報告・問い合わせ</h2>
      <p>
        誤りの報告や問い合わせは、このサイトのリポジトリの
        <a href={EXTERNAL_LINKS.REPORT}>GitHub Issues</a>
        で受け付けます。本家（チームみらい）の窓口ではありません。
      </p>
      <h2>7. 規約の変更</h2>
      <p>本規約は必要に応じて変更することがあります。</p>
    </article>
  );
}
