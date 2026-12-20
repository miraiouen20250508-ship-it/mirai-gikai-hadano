import Link from "next/link";
import { EXTERNAL_LINKS } from "@/config/external-links";
import { DISCLAIMER, LAST_UPDATED, NEXT_UPDATE, SITE_NAME } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-name">{SITE_NAME}</p>
        <p>{DISCLAIMER}</p>
        <p>
          掲載内容は秦野市議会公式サイト等の公式資料をもとにした要約です。
          正確さは公式資料が優先します。AIインタビュー・AIチャット等の
          AI機能は提供していません。
        </p>
        <nav aria-label="フッター案内">
          <ul className="footer-links">
            <li>
              <Link href="/about">このサイトについて</Link>
            </li>
            <li>
              <Link href="/terms">利用規約</Link>
            </li>
            <li>
              <Link href="/privacy">プライバシーポリシー</Link>
            </li>
            <li>
              <Link href="/developers">開発者向け・ソースコード</Link>
            </li>
            <li>
              <a href={EXTERNAL_LINKS.REPORT}>誤りの報告（GitHub Issues）</a>
            </li>
            <li>
              <a href={EXTERNAL_LINKS.OFFICIAL_COUNCIL}>
                秦野市議会 公式サイト
              </a>
            </li>
            <li>
              <a href={EXTERNAL_LINKS.GITHUB_REPO}>
                このサイトのソースコード（AGPL-3.0）
              </a>
            </li>
          </ul>
        </nav>
        <p className="footer-dates">
          最終更新日：<time dateTime="2026-12-20">{LAST_UPDATED}</time>
          ／次回更新予定日：<time dateTime="2026-12-21">{NEXT_UPDATE}</time>
          （毎週公式サイトを確認し、資料がそろった場合に更新します）
        </p>
      </div>
    </footer>
  );
}
