"use client";
import { useState, useEffect } from "react";
import { linkHorizontal } from "d3-shape";
import type { Claim } from "../lib/schema";
import { url } from "../lib/nav";
const fmt = (n: number) => "C" + String(n).padStart(2, "0");
const subjects = [
  "训练目的",
  "副本形态",
  "技术必要",
  "法定许可",
  "定制训练",
  "授权范围",
  "许可优先",
  "公共收益",
  "规范依据",
  "建议条文",
  "市场稀释",
  "证明责任",
];
export function Graph({
  claims,
  refs,
}: {
  claims: Claim[];
  refs: Record<string, string>;
}) {
  const [chosen, C] = useState("C06"),
    [filter, F] = useState(0),
    [list, L] = useState(false);
  useEffect(() => {
    const hash = () => {
      let k = location.hash.slice(1);
      if (claims.some((c) => c.id === k)) {
        C(k);
        F(0);
      }
    };
    hash();
    window.addEventListener("hashchange", hash);
    return () => window.removeEventListener("hashchange", hash);
  }, [claims]);
  let shown = claims.filter((c) =>
    filter === 2 ? c.rebuts.length : filter === 3 ? c.sourceQuote : true,
  );
  const c = shown.find((v) => v.id === chosen) || shown[0];
  function select(id: string) {
    history.replaceState(null, "", "#" + id);
    C(id);
  }
  const pos = (id: string): [number, number] => {
    let n = +id.slice(1) - 1;
    return [90 + Math.floor(n / 3) * 188, 52 + (n % 3) * 112];
  };
  const link = linkHorizontal();
  return (
    <>
      <div className="choices">
        {["全部关系", "仅本文主张", "仅争议", "仅已提供原文"].map((s, i) => (
          <button key={s} aria-pressed={filter === i} onClick={() => F(i)}>
            {s}
          </button>
        ))}
        <button onClick={() => L(!list)}>
          {list ? "图谱视图" : "列表视图"}
        </button>
      </div>
      <div className="graphGrid">
        <div>
          {!list && (
            <div className="map">
              <svg viewBox="0 0 744 330" aria-hidden>
                {shown.flatMap((a) =>
                  a.supports
                    .filter((id) => shown.some((b) => b.id === id))
                    .map((id) => {
                      let [x, y] = pos(a.id),
                        [u, v] = pos(id);
                      return (
                        <path
                          key={a.id + id}
                          d={
                            x === u
                              ? `M${x} ${y} Q${x + 145} ${(y + v) / 2} ${u} ${v}`
                              : link({ source: [x, y], target: [u, v] }) || ""
                          }
                          fill="none"
                          stroke={
                            a.id === c.id || id === c.id
                              ? "var(--blue)"
                              : "var(--rule)"
                          }
                          strokeWidth="2"
                        />
                      );
                    }),
                )}
              </svg>
              {shown.map((a) => {
                const [x, y] = pos(a.id);
                return (
                  <button
                    style={{ left: x / 7.44 + "%", top: y / 3.3 + "%" }}
                    key={a.id}
                    aria-pressed={a === c}
                    onClick={() => select(a.id)}
                  >
                    {a.id}　{subjects[+a.id.slice(1) - 1]}
                  </button>
                );
              })}
            </div>
          )}
          <div className={list ? "" : "mobileList"}>
            {shown.map((a) => (
              <button
                key={a.id}
                className="row w-full"
                aria-pressed={a === c}
                onClick={() => select(a.id)}
              >
                {a.id}　{a.title}
              </button>
            ))}
          </div>
          {filter !== 1 && (
            <div className="relations">
              {[
                ...c.supports.map((id) => [
                  "支持",
                  id,
                  subjects[+id.slice(1) - 1],
                ]),
                ...c.relatedStatutes.map((s) => [
                  "适用",
                  "statute#S" + s,
                  "著作权法第" + s + "条",
                ]),
                ...c.relatedCitations.map((k) => [
                  "文献",
                  "bibliography#" + k,
                  refs[k],
                ]),
                ...c.relatedCases.map((k) => ["案例", "cases#" + k, refs[k]]),
                ["限定", "typology#", c.conditions[0]],
                ["证明", "evidence#", c.openQuestions[0]],
                [
                  c.rebuts.length ? "反驳" : "限定",
                  "questions#" + c.id,
                  c.counterarguments[0],
                ],
              ].map(([r, id, v]) => (
                <a
                  className="row"
                  href={
                    id.includes("#")
                      ? url(id.split("#")[0]) + "#" + id.split("#")[1]
                      : "#" + id
                  }
                  key={r + id}
                >
                  <span>{r}</span>　{v} ↗
                </a>
              ))}
            </div>
          )}
        </div>
        <aside aria-live="polite">
          <p className="eyebrow">
            {c.id}　/　{c.type}
          </p>
          <h2>{c.title}</h2>
          <p>{c.fullClaim}</p>
          <blockquote>
            {c.sourceQuote}
            <a href={url("thesis") + "#" + c.id}>
              {c.sourceSection} · 原文位置 ↗
            </a>
          </blockquote>
          <h3>相反观点或限定</h3>
          <p>{c.counterarguments[0]}</p>
          <h3>待查事实</h3>
          <p>{c.openQuestions[0]}</p>
          <a href={url(c.route)}>进入对应专题 →</a>
        </aside>
      </div>
      <details>
        <summary>阅读全部 12 个命题及其原文</summary>
        {claims.map((a, i) => (
          <article className="block" id={a.id + "-source"} key={fmt(i + 1)}>
            <h3>
              {a.id}　{a.title}
            </h3>
            <p>{a.fullClaim}</p>
            <p>
              {a.conditions[0]}。{a.counterarguments[0]}
            </p>
            <blockquote>{a.sourceQuote}</blockquote>
            <a href={url("thesis") + "#" + a.id}>{a.sourceSection} ↗</a>
          </article>
        ))}
      </details>
    </>
  );
}
