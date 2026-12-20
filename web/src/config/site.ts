/**
 * サイト全体の設定定数。
 * フォーク先リポジトリ名が変わった場合は GITHUB_REPO だけを差し替える。
 */
export const SITE_NAME = "みらい議会＠秦野市";
export const SITE_DESCRIPTION =
  "秦野市議会の議案・審議結果・一般質問を、公式資料をもとに会期ごとにまとめた非公式サイトです。";

/** このフォーク自身のリポジトリ（AGPL-3.0 第13条のソース公開先） */
export const GITHUB_REPO =
  "https://github.com/miraiouen20250508-ship-it/mirai-gikai-hadano";
/** 誤り報告先（このサイト自身のリポジトリの Issues） */
export const REPORT_ISSUES_URL = `${GITHUB_REPO}/issues`;
/** フォーク元の公式リポジトリ（派生元表示用） */
export const UPSTREAM_REPO = "https://github.com/team-mirai/mirai-gikai";
/** 本家「みらい議会」（混同防止のため区別して案内する） */
export const UPSTREAM_SITE = "https://gikai.team-mir.ai/";
/** 秦野市議会 公式サイト */
export const OFFICIAL_COUNCIL_URL =
  "https://www.city.hadano.kanagawa.jp/gikai/";

/** 最終更新日と次回更新予定日（毎週の確認に合わせる） */
export const LAST_UPDATED = "2026年12月20日";
export const NEXT_UPDATE = "2026年12月21日";

export const DISCLAIMER =
  "これは政党チームみらいが運営しているものではありません。個人が非公式に運営するサイトです。";
