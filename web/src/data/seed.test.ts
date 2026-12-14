import { describe, expect, it } from "vitest";
import seed from "./seed.json";
import type { SiteData } from "./types";

const data = seed as unknown as SiteData;

describe("seed data", () => {
  it("令和8年度の会期と開催予定を含む", () => {
    expect(data.sessions.length).toBeGreaterThanOrEqual(5);
    expect(data.sessions.some((s) => s.status === "upcoming")).toBe(true);
    for (const session of data.sessions) {
      if (session.status === "upcoming") {
        expect(session.bills).toHaveLength(0);
        expect(session.questions).toHaveLength(0);
      }
    }
  });

  it("議案IDが一意で、詳しい版の状態を持つ", () => {
    const bills = data.sessions.flatMap((s) => s.bills);
    expect(bills.length).toBeGreaterThan(0);
    expect(new Set(bills.map((b) => b.id)).size).toBe(bills.length);
    for (const bill of bills) {
      expect(["ready", "pending"]).toContain(bill.detailStatus);
      expect(bill.number).not.toBe("");
      expect(bill.title).not.toBe("");
    }
  });

  it("議員名簿と出典がある", () => {
    expect(data.members.length).toBeGreaterThan(0);
    expect(data.sources.length).toBeGreaterThan(0);
    for (const source of data.sources) {
      expect(source.url).toMatch(/^https:\/\//);
    }
  });
});
