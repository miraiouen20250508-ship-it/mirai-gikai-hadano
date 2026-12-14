import Link from "next/link";
import { SITE_NAME } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} トップへ`}>
          {/* 独自ロゴ（水無川の流れと丹沢の山並みを模した簡易マーク）。チームみらいのロゴは使わない */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 48 48"
            role="img"
            aria-label="水無川の流れと丹沢の山並みのマーク"
            className="brand-mark"
          >
            <path d="M6 30 Q14 22 24 30 Q34 38 42 30 L42 38 Q34 46 24 38 Q14 30 6 38 Z" fill="var(--primary)" />
            <path d="M10 18 Q20 8 34 14 Q38 16 42 12 Q40 20 34 22 Q20 28 10 18 Z" fill="var(--accent)" />
            <circle cx="16" cy="17" r="2" fill="#ffffff" />
          </svg>
          <span>{SITE_NAME}</span>
        </Link>
        <nav aria-label="サイト内案内">
          <ul className="nav-list">
            <li>
              <Link href="/#sessions">会議ごとの議案・質問</Link>
            </li>
            <li>
              <Link href="/#members">議員名簿</Link>
            </li>
            <li>
              <Link href="/about">このサイトについて</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
