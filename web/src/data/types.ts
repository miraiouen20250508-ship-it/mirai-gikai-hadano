export type SessionStatus = "held" | "ongoing" | "upcoming";

export interface Bill {
  /** URL用ID（例: 2026-03-gian-1）。個別ページは /bills/[id] */
  id: string;
  number: string;
  title: string;
  /** 審議結果（可決・否決・認定・同意・継続審査など公式表記） */
  result: string;
  /** 賛否が公式公表されている場合のみ（例: 賛成17・反対1） */
  vote?: string;
  /** やさしい版: 何を決める議案か */
  summary?: string;
  /** 議事ベース: 質疑・討論で何が問われ、どう答弁され、どこで意見が分かれたか */
  discussion?: string;
  /**
   * 詳しい版の本文。週20件目安で少しずつ追加する運用のため、
   * 未整備の議案は detailStatus: "pending" とし detail は空にする。
   */
  detail?: string;
  detailStatus: "ready" | "pending";
  sourceUrl?: string;
}

export interface Question {
  member: string;
  faction?: string;
  /** 一般質問 / 代表質疑 など */
  kind?: string;
  topic: string;
  questionSummary?: string;
  answerSummary?: string;
  sourceUrl?: string;
}

export interface Session {
  id: string;
  name: string;
  type: "定例会" | "臨時会";
  startDate?: string;
  endDate?: string;
  status: SessionStatus;
  /** 会期の流れ・議事の要点 */
  overview?: string;
  /** 資料の公表状況など留保事項 */
  notes?: string;
  bills: Bill[];
  questions: Question[];
  sourceUrls?: string[];
}

export interface Member {
  name: string;
  role?: string;
  faction?: string;
  note?: string;
}

export interface SiteData {
  fiscalYearLabel: string;
  /** 年度全体の流れの導入 */
  yearOverview: string;
  sessions: Session[];
  members: Member[];
  memberNote?: string;
  sources: { label: string; url: string }[];
}
