import type { Metadata } from "next";
import { EXTERNAL_LINKS } from "@/config/external-links";
import { DISCLAIMER, SITE_NAME } from "@/config/site";

export const metadata: Metadata = { title: "プライバシーポリシー" };

export default function PrivacyPage() {
  return (
    <article>
      <h1>プライバシーポリシー</h1>
      <p>
        「{SITE_NAME}」は個人が非公式に運営するサイトです。{DISCLAIMER}
      </p>
      <h2>個人情報の収集について</h2>
      <p>
        本サイトは会員登録機能を持たず、閲覧者の氏名・メールアドレス等の
        個人情報を収集しません。AIインタビュー・AIチャット等のAI機能も
        提供していないため、それらに伴うデータ収集もありません。
      </p>
      <h2>アクセス情報について</h2>
      <p>
        ホスティング事業者（Vercel）が、サービス提供・セキュリティ確保のため
        アクセスログ等の技術情報を処理する場合があります。その取り扱いは
        各事業者のプライバシーポリシーに従います。
      </p>
      <h2>外部リンクについて</h2>
      <p>
        本サイトからリンクする外部サイト（秦野市議会公式サイト、GitHub等）
        における個人情報の取り扱いについては、各サイトの定めに従います。
      </p>
      <h2>問い合わせ</h2>
      <p>
        本ポリシーに関する問い合わせは、このサイトのリポジトリの
        <a href={EXTERNAL_LINKS.REPORT}>GitHub Issues</a>
        で受け付けます。本家（チームみらい）の窓口ではありません。
      </p>
      <h2>改定</h2>
      <p>本ポリシーは必要に応じて改定することがあります。</p>
    </article>
  );
}
