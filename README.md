# みらい議会＠秦野市

秦野市議会の議案・審議結果・一般質問を、公式資料をもとに会期ごとに
まとめたサイトです。

**これは政党チームみらいが運営しているものではありません。**
個人が非公式に運営するサイトです。AIインタビュー・AIチャット等の
AI機能は提供していません。トップ画像は生成AIで作成したイメージです。

## 派生元とライセンス

本サイトはオープンソースの「みらい議会」
（https://github.com/team-mirai/mirai-gikai 、AGPL-3.0）をフォークし、
2026年12月14日に秦野市議会向けに改変したものです。
改変後のソースコードはこのリポジトリで公開しています（AGPL-3.0 第13条）。
フォーク時の必須要件は [FORK_GUIDELINES.md](./FORK_GUIDELINES.md) を参照。

## 構成

- `web/` — Next.js アプリ（Vercel、Root Directory: `web`）
- データベース: Neon（自治体ごとにプロジェクト分離、リージョン Singapore）。
  接続文字列は Vercel の環境変数 `DATABASE_URL` のみに設定する。
  未設定時は同梱シードデータ `web/src/data/seed.json` で表示する。
- スキーマ: `db/neon-schema.sql`、投入: `pnpm db:seed:neon`

## 開発

```bash
pnpm install
pnpm dev
pnpm typecheck && pnpm test && pnpm build
```

## Neon / Vercel セットアップ手順

1. Neon で新規プロジェクトを作成する（リージョン: Singapore）。
2. 接続文字列を Vercel プロジェクトの環境変数 `DATABASE_URL` に登録する
   （Production / Preview）。コードやチャットには書かない。
3. ローカルで `DATABASE_URL=... pnpm db:seed:neon` を実行して投入する。
4. Vercel の Root Directory を `web` に設定してデプロイする。

## 更新運用

毎週秦野市議会公式サイトを確認し、資料がそろった場合のみ更新。
掲載済み内容も公式資料と照合して誤りを修正する。
議案の「詳しい版」は週20件目安で追加する。

誤りの報告はこのリポジトリの GitHub Issues へお願いします。
