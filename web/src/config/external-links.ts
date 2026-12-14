import {
  GITHUB_REPO,
  OFFICIAL_COUNCIL_URL,
  REPORT_ISSUES_URL,
  UPSTREAM_REPO,
  UPSTREAM_SITE,
} from "./site";

/**
 * 外部リンク定数。
 * 誤り報告・FAQ・紹介は本家（チームみらい）のフォームやページを指さず、
 * このサイト自身のリポジトリと公式議会サイトだけを指す。
 * 本家への寄附ボタンは置かない。
 */
export const EXTERNAL_LINKS = {
  /** 誤り報告: このサイトのリポジトリの GitHub Issues */
  REPORT: REPORT_ISSUES_URL,
  /** よくある質問はサイト内の「このサイトについて」で案内する */
  FAQ: "/about",
  /** 紹介ページはサイト内の「このサイトについて」 */
  ABOUT: "/about",
  /** 秦野市議会 公式サイト */
  OFFICIAL_COUNCIL: OFFICIAL_COUNCIL_URL,
  /** このフォーク自身のソースコード（AGPL-3.0 第13条） */
  GITHUB_REPO,
  /** フォーク元リポジトリ（派生元の表示） */
  UPSTREAM_REPO,
  /** 本家「みらい議会」（別サイトである旨を添えて案内する） */
  UPSTREAM_SITE,
} as const;
