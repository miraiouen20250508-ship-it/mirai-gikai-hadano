"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Bill, Question, Session } from "@/data/types";

function resultMark(result: string): string {
  if (/否決|不認定|不採択/.test(result)) return "×";
  if (/継続|審査中|未定|予定/.test(result)) return "…";
  if (/可決|認定|同意|採択|承認|決定|選挙|報告/.test(result)) return "○";
  return "・";
}

function BillRow({ bill }: { bill: Bill }) {
  return (
    <li className="bill-row">
      <Link href={`/bills/${bill.id}`} className="bill-link">
        <span className="bill-number">{bill.number}</span>
        <span className="bill-title">{bill.title}</span>
        <span className="bill-result">
          <span aria-hidden="true">{resultMark(bill.result)}</span>{" "}
          {bill.result || "結果未公表"}
          {bill.vote ? `（${bill.vote}）` : ""}
        </span>
      </Link>
      {bill.summary ? <p className="bill-summary">{bill.summary}</p> : null}
    </li>
  );
}

function QuestionCard({ question }: { question: Question }) {
  return (
    <article className="question-card">
      <h4>
        {question.member}
        {question.faction ? (
          <span className="question-faction">（{question.faction}）</span>
        ) : null}
        {question.kind ? (
          <span className="question-kind">{question.kind}</span>
        ) : null}
      </h4>
      <p className="question-topic">{question.topic}</p>
      {question.questionSummary ? (
        <p>
          <strong>質問：</strong>
          {question.questionSummary}
        </p>
      ) : null}
      {question.answerSummary ? (
        <p>
          <strong>答弁：</strong>
          {question.answerSummary}
        </p>
      ) : null}
      {question.sourceUrl ? (
        <p className="source-link">
          <a href={question.sourceUrl}>公式資料で確認する</a>
        </p>
      ) : null}
    </article>
  );
}

function SessionPanel({ session }: { session: Session }) {
  if (session.status === "upcoming") {
    return (
      <div>
        <p>
          {session.name}は開催予定です
          {session.startDate ? `（${session.startDate}〜）` : ""}。
          まだ開かれていないため、議案・質問の資料は掲載していません。
        </p>
        {session.notes ? <p>{session.notes}</p> : null}
      </div>
    );
  }
  return (
    <div>
      {session.overview ? (
        <section aria-label={`${session.name}の議事の要点`}>
          <h3>議事で読む</h3>
          {session.overview.split("\n").map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </section>
      ) : null}
      {session.notes ? <p className="session-notes">{session.notes}</p> : null}

      <h3>議案・審議結果（{session.bills.length}件）</h3>
      {session.bills.length > 0 ? (
        <ul className="bill-list">
          {session.bills.map((bill) => (
            <BillRow key={bill.id} bill={bill} />
          ))}
        </ul>
      ) : (
        <p>公式資料で確認できた議案はまだありません。</p>
      )}

      <h3>一般質問・代表質疑（{session.questions.length}人）</h3>
      <p className="section-note">
        議員1人ごとのカードで表示しています。議員や質問への評価・点数付けはしていません。
      </p>
      {session.questions.length > 0 ? (
        <div className="question-grid">
          {session.questions.map((q, i) => (
            <QuestionCard key={`${q.member}-${i}`} question={q} />
          ))}
        </div>
      ) : (
        <p>公式資料で確認できた一般質問はまだありません。</p>
      )}

      {session.sourceUrls && session.sourceUrls.length > 0 ? (
        <p className="source-link">
          出典：
          {session.sourceUrls.map((url, i) => (
            <span key={url}>
              {i > 0 ? "／" : ""}
              <a href={url}>公式資料{i + 1}</a>
            </span>
          ))}
        </p>
      ) : null}
    </div>
  );
}

export function SessionTabs({ sessions }: { sessions: Session[] }) {
  const defaultIndex = Math.max(
    0,
    sessions.findIndex((s) => s.status === "ongoing")
  );
  const [active, setActive] = useState(defaultIndex);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (index + 1) % sessions.length;
    if (event.key === "ArrowLeft")
      next = (index - 1 + sessions.length) % sessions.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = sessions.length - 1;
    if (next !== null) {
      event.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div>
      <div role="tablist" aria-label="会議の切り替え" className="tab-list">
        {sessions.map((session, index) => (
          <button
            key={session.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            role="tab"
            id={`tab-${session.id}`}
            aria-selected={active === index}
            aria-controls={`panel-${session.id}`}
            tabIndex={active === index ? 0 : -1}
            className={active === index ? "tab tab-active" : "tab"}
            onClick={() => setActive(index)}
            onKeyDown={(e) => onKeyDown(e, index)}
          >
            {session.name}
            {session.status === "ongoing" ? "（開催中）" : ""}
            {session.status === "upcoming" ? "（開催予定）" : ""}
          </button>
        ))}
      </div>
      {sessions.map((session, index) => (
        <section
          key={session.id}
          role="tabpanel"
          id={`panel-${session.id}`}
          aria-labelledby={`tab-${session.id}`}
          hidden={active !== index}
          className="tab-panel"
        >
          <h2>
            {session.name}
            {session.startDate
              ? `（${session.startDate}${session.endDate ? `〜${session.endDate}` : ""}）`
              : ""}
          </h2>
          <SessionPanel session={session} />
        </section>
      ))}
    </div>
  );
}
