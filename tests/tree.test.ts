import { describe, it, expect } from "vitest";
import { claims, cases, citations, sources } from "../lib/content";
import { decide, outcomes } from "../lib/tree";
import { routes } from "../lib/nav";
describe("decision tree", () => {
  it("reaches every result including missing facts", () => {
    const seen = new Set();
    function walk(path: number[]) {
      expect(path.length).toBeLessThan(8);
      const { result } = decide(path);
      if (result < 0) {
        for (const a of [0, 1, 2]) walk([...path, a]);
        return;
      }
      seen.add(result);
      expect(claims[outcomes[result][2] - 1].sourceQuote).toBeTruthy();
    }
    walk([]);
    expect(seen.size).toBe(7);
  });
  it("keeps a licensing obstacle separate from public benefit", () => {
    expect(decide([1, 1, 0, 1]).result).toBe(3);
    expect(decide([1, 1, 0, 0, 0]).result).toBe(5);
    expect(decide([0, 0]).result).toBe(0);
    expect(decide([1, 0]).result).toBe(1);
  });
});
it("checks every content reference", () => {
  expect(new Set(claims.map((c) => c.id)).size).toBe(12);
  for (const c of claims) {
    expect(Object.keys(routes)).toContain(c.route);
    for (const k of [...c.relatedCases, ...c.relatedCitations, ...c.supports])
      expect([...cases, ...citations, ...claims].some((x) => x.id === k)).toBe(
        true,
      );
  }
  for (const s of sources)
    expect(s.quote.length).toBe(s.sourceSpan.end - s.sourceSpan.start);
});
