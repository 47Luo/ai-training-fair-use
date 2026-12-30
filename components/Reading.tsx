"use client";
import { useState } from "react";
import { url } from "../lib/nav";
const stages = [
  [
    "数据获取",
    "扫描件与下载文件",
    "服务器留存的完整小说可以被反复读取。依本文，内部使用也能形成复制。",
    "作品是否实际下载，能否与具体文件匹配？",
    158,
  ],
  [
    "预处理",
    "去重、分词和格式变更",
    "从网页转成 TXT 仍可能保留完整表达。",
    "技术处理后究竟留存了哪些受保护表达？",
    159,
  ],
  [
    "训练",
    "文件调用、临时运算和参数变化",
    "仅依附运算并随之消失的数据欠缺稳定性。可供下次调用的缓存另行评价。",
    "文件是随计算清除，还是继续留存？",
    168,
  ],
  [
    "模型留存",
    "模型参数与独立资料库",
    "查明表达是否稳定固定于参数，同时单独评价长期保管的副本。",
    "相似输出是否来自输入、检索等其他来源？",
    174,
  ],
];
export function Pipeline() {
  const [i, I] = useState(0);
  return (
    <>
      <div className="choices">
        {stages.map(([t], j) => (
          <button key={t} aria-pressed={j === i} onClick={() => I(j)}>
            0{j + 1}　{t}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {stages.map(([t, s, p, q, k], j) => (
          <section key={t} className={"work stage " + (i === j ? "now" : "")}>
            <small>{t}</small>
            <h2>{s}</h2>
            <p>{p}</p>
            <p>争点　{q}</p>
            <a href={url("thesis") + "#p" + k}>查看原文 ↗</a>
          </section>
        ))}
      </div>
      <details>
        <summary>四阶段文字版</summary>
        {stages.map(([t, s, p, q]) => (
          <p key={t}>
            {t}　{s}。{p}
            {q}
          </p>
        ))}
      </details>
    </>
  );
}
const rows = [
  [
    "非表达性使用",
    "商建刚关注训练者从中提取的思想。",
    "提取规律不消除制作副本的事实。",
    "0",
  ],
  [
    "技术中间复制",
    "张吉豫、汪赛飞从附随性和转换目的讨论合理使用。",
    "必需的技术步骤仍需要许可或例外依据。",
    "2",
  ],
  [
    "传播性要求",
    "施小雪主张在固定之外考察传播性。",
    "内部副本也可能稳定保存表达。",
    "1",
  ],
  [
    "模型记忆",
    "王迁以稳定重复的长篇近似输出说明固定的可能。",
    "需排除外部检索和输入，一次相似输出不足以证明固定。",
    "3",
  ],
  [
    "临时数据",
    "本文讨论运算中的短暂数据状态。",
    "随计算消失的瞬时状态与可再次读取的缓存要分开。",
    "",
  ],
];
export function Matrix() {
  const [view, V] = useState(0);
  return (
    <>
      <div className="choices">
        {["并排阅读", "学者观点与争点", "本文评价"].map((t, i) => (
          <button key={t} aria-pressed={view === i} onClick={() => V(i)}>
            {t}
          </button>
        ))}
      </div>
      {rows.map(([t, a, b, r]) => (
        <section className="block" key={t}>
          <h2>{t}</h2>
          <div className="grid2">
            {view !== 2 && <p>争点　{a}</p>}
            {view !== 1 && <p>本文　{b}</p>}
          </div>
          <a
            href={r ? url("bibliography") + "#L" + r : url("thesis") + "#p168"}
          >
            核对出处 ↗
          </a>
        </section>
      ))}
    </>
  );
}
