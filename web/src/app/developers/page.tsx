import type { Metadata } from "next";
import { EXTERNAL_LINKS } from "@/config/external-links";
import { DISCLAIMER, SITE_NAME } from "@/config/site";

export const metadata: Metadata = { title: "開発者向け・ソースコード" };

export default function DevelopersPage() {
  return (
    <article>
      <h1>開発者向け・ソースコード</h1>
      <p>
        「{SITE_NAME}」は個人が非公式に運営するサイトです。{DISCLAIMER}
      </p>
      <h2>ソースコード公開（AGPL-3.0）</h2>
      <p>
        本サイトはオープンソースの「みらい議会」をフォークして改変したものです。
        AGPL-3.0 第13条に基づき、実際に稼働している改変後のソースコードを
        <a href={EXTERNAL_LINKS.GITHUB_REPO}>このサイトのリポジトリ</a>
        で公開しています。フォーク元は
        <a href={EXTERNAL_LINKS.UPSTREAM_REPO}>
          team-mirai/mirai-gikai
        </a>
        です。
      </p>
      <h2>構成</h2>
      <ul>
        <li>フロントエンド: Next.js（Vercelで公開）</li>
        <li>
          データベース: Neon（自治体ごとにプロジェクトを分離、リージョンは
          Singapore）。接続文字列は環境変数 DATABASE_URL でのみ管理します。
        </li>
        <li>AIインタビュー・AIチャット等のAI機能は提供していません。</li>
      </ul>
      <h2>誤りの報告</h2>
      <p>
        誤りの報告は
        <a href={EXTERNAL_LINKS.REPORT}>GitHub Issues</a>
        へお願いします。
      </p>
    </article>
  );
}
