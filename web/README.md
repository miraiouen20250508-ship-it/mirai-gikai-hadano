# web（みらい議会＠秦野市）

Next.js アプリ本体。詳細はリポジトリ直下の README.md を参照。
Vercel の Root Directory はこの `web` ディレクトリ。
環境変数は `DATABASE_URL`（Neon、Singapore）のみ。未設定時は
`src/data/seed.json` にフォールバックする。
