"use client";
import { useState } from "react";
import { decide, questions, outcomes } from "../lib/tree";
import { url, notice } from "../lib/nav";
const opts = ["是", "否", "证据不足"];
export function Ref({ n }: { n: number }) {
  const id = "C" + String(n).padStart(2, "0");
  return <a href={url("argument") + "#" + id}>查看 {id} 原文与理由 ↗</a>;
}
export function Tree() {
  const [path, P] = useState<number[]>([]),
    { step, result } = decide(path),
    out = outcomes[result];
  return (
    <>
      <p>
        沿论文提出的制度方案推演。每次只考虑一部作品的一次复制，选择保存在当前页面。
      </p>
      <div className="work">
        {path.map((a, i) => (
          <button
            className="row w-full"
            key={i}
            onClick={() => P(path.slice(0, i))}
          >
            {questions[decide(path.slice(0, i)).step]} <b>{opts[a]} ↶</b>
          </button>
        ))}
        <div aria-live="polite">
          {out ? (
            <>
              <h2>{out[0]}</h2>
              <p>{out[1]}</p>
              <Ref n={out[2]} />
              <p>风险提示　推演结果不能替代法定依据或具体授权。</p>
            </>
          ) : (
            <>
              <small>第 {path.length + 1} 问</small>
              <h2>{questions[step]}</h2>
              <div className="choices">
                {opts.map((o, i) => (
                  <button key={o} onClick={() => P([...path, i])}>
                    {o}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        {path.length > 0 && (
          <button className="link" onClick={() => P([])}>
            重新开始 ↺
          </button>
        )}
        <small>{notice}</small>
      </div>
      <details>
        <summary>完整判断路径与全部结果</summary>
        <ol>
          {questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
        {outcomes.map((o) => (
          <p key={o[0]}>
            <b>{o[0]}</b>　{o[1]} <Ref n={o[2]} />
          </p>
        ))}
      </details>
    </>
  );
}
const facts = [
  ["全文复制", 0, "查明副本用途和法定情形。复制成立并不回答能否适用例外。"],
  ["模型未复现原作", 1, "仍需核实生成内容是否满足同一阅读需求。"],
  ["大量同类生成内容", 1, "查明规模、分发渠道与涉案模型之间的联系。"],
  ["存在许可市场", 0, "核查合同是否覆盖争议作品和用途，原有交易能否实现。"],
  ["未发现许可渠道", 0, "还要调查其他授权渠道与替代语料。"],
  ["原作收入下降", 2, "比较同期、同渠道的读者变化，不能仅凭收入下降认定损害。"],
] as const;
export function Lab() {
  const [sel, S] = useState<number[]>([]);
  return (
    <>
      <p>在作者拟增设例外的假设下，选取一组事实，观察还需证明什么。</p>
      <div className="choices">
        {facts.map(([t], i) => (
          <button
            key={t}
            aria-pressed={sel.includes(i)}
            onClick={() =>
              S(
                sel.includes(i)
                  ? sel.filter((x) => x !== i)
                  : [
                      ...sel.filter(
                        (x) => !((i === 3 && x === 4) || (i === 4 && x === 3)),
                      ),
                      i,
                    ],
              )
            }
          >
            {t}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {["特定情形", "作品正常使用", "著作权人合法权益"].map((t, i) => (
          <section className="block" key={t}>
            <h2>
              0{i + 1}　{t}
            </h2>
            <p>
              {
                [
                  "找到具体法定依据，单凭利益衡量不足以新增例外。",
                  "同一需求、可归因的供给规模与重要利用方式的实质减损须逐一核查。",
                  "评估损失是否应由权利人承受，并核实取得方式和留存范围。",
                ][i]
              }
            </p>
            {facts.map(([name, k, v], j) =>
              sel.includes(j) && k === i ? (
                <p key={name} className="callout">
                  待证　{v}
                </p>
              ) : null,
            )}
          </section>
        ))}
      </div>
      <b>市场稀释是后两步的待证事实，不构成独立要件。</b>
      <small>{notice}</small>
      <Ref n={11} />
      <details>
        <summary>查看全部事实提示</summary>
        {facts.map(([t, , v]) => (
          <p key={t}>
            {t}　{v}
          </p>
        ))}
      </details>
    </>
  );
}
export const chain = [
  ["训练复制", "下载和入库日志能否定位该作品？", "可能只采集了同站其他作品。"],
  [
    "模型学习",
    "训练批次、调用记录与版本如何对应？",
    "文件可能在过滤时被剔除。",
  ],
  [
    "同类内容增加",
    "样本来自涉案模型吗？核查发布时间和数量。",
    "同期其他模型也可能上线。",
  ],
  [
    "读者分流",
    "接触与未接触组的阅读、推荐与付费记录如何变化？",
    "平台调整了推荐规则。",
  ],
  [
    "市场影响",
    "重要交易渠道是否持续减损？",
    "作品完结、价格变化也会改变收入。",
  ],
];
export function Market() {
  const [v, V] = useState(24);
  return (
    <>
      <p>假设同一渠道出现更多同类生成小说，逐段检验一条可能的因果链。</p>
      <div className="work">
        <label>
          模拟供给量　{v} 份
          <input
            type="range"
            min="1"
            max="80"
            value={v}
            onChange={(e) => V(+e.target.value)}
          />
        </label>
        <div className="supply" aria-hidden>
          {Array.from({ length: 80 }, (_, i) => (
            <i key={i} style={{ opacity: i < v ? 1 : 0.12 }} />
          ))}
        </div>
        仅为示意，不能自动归因于具体复制行为，也不能由此计算损失。
        <small>{notice}</small>
      </div>
      {chain.map(([t, q, alt], i) => (
        <div className="block" key={t}>
          <h2>
            0{i + 1}　{t}
          </h2>
          <p>待证　{q}</p>
          <p>替代解释　{alt}</p>
        </div>
      ))}
      <Ref n={11} />
    </>
  );
}
