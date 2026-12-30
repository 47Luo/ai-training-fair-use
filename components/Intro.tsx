"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { url, notice } from "../lib/nav";
function Field({ active }: { active: boolean }) {
  return (
    <svg
      className="field"
      viewBox="0 0 560 450"
      role="img"
      aria-label="文件分层汇入模型的概念图，数据访问权与训练授权需要分别核查"
    >
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="currentColor" opacity=".26" />
        </pattern>
        <linearGradient id="paper" x2="1" y2="1">
          <stop stopColor="var(--bg)" />
          <stop offset="1" stopColor="var(--tint)" />
        </linearGradient>
        <linearGradient id="wire">
          <stop stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".3" />
        </linearGradient>
      </defs>
      <rect x="4" y="20" width="551" height="397" fill="url(#dots)" />
      <g stroke="currentColor" strokeWidth="1.2">
        {[4, 3, 2, 1, 0].map((i) => (
          <g key={i} transform={"translate(0 " + i * 22 + ")"}>
            <path
              d="M28 162L159 91L265 149L134 221Z"
              fill={i === 3 ? "currentColor" : "url(#paper)"}
            />
            <path d="M28 162v5l106 59 131-72v-5l-131 72z" fill="var(--bg)" />
          </g>
        ))}
      </g>
      <g transform="matrix(.95 .52 -.9 .49 157 106)" fill="currentColor">
        <rect width="42" height="10" />
        {Array.from({ length: 8 }, (_, i) => (
          <rect
            key={i}
            y={25 + i * 11}
            width={i % 3 === 0 ? "58" : "78"}
            height="2.4"
            opacity=".66"
          />
        ))}
      </g>
      <g stroke="url(#wire)" fill="none">
        {Array.from({ length: 32 }, (_, i) => (
          <path
            key={i}
            d={`M${214 + (i % 4) * 10} ${181 + i * 2.45} C315 ${115 + i * 5} 329 ${367 - i * 7} 414 ${295 - i * 4.5}`}
            strokeWidth={i % 6 === 0 ? 1.8 : 0.76}
          />
        ))}
      </g>
      <g stroke="currentColor" fill="var(--bg)" strokeWidth="1.3">
        {[0, 1, 2].map((j) => (
          <g key={j} transform={"translate(" + j * 47 + " " + -j * 26 + ")"}>
            {Array.from({ length: 6 }, (_, i) => (
              <g key={i}>
                {j < 2 &&
                  [0, 1, 2, 3, 4, 5].map((k) => (
                    <path
                      key={k}
                      d={`M395 ${196 + i * 25} L442 ${170 + k * 25}`}
                      opacity=".22"
                    />
                  ))}
                <circle
                  cx="395"
                  cy={196 + i * 25}
                  r={j === 1 ? 5 : 4}
                  fill={active || i % 3 === j ? "currentColor" : "var(--bg)"}
                />
              </g>
            ))}
          </g>
        ))}
      </g>
      <g
        fill="currentColor"
        fontSize="11"
        fontFamily="monospace"
        letterSpacing="1"
      >
        <path
          d="M62 100V65h60M466 325v45h-72"
          fill="none"
          stroke="currentColor"
        />
        <text x="62" y="54">
          01 / CORPUS
        </text>
        <text x="391" y="390">
          02 / MODEL
        </text>
        <text x="30" y="385">
          +　　 +　　 +
        </text>
      </g>
    </svg>
  );
}
export function Intro() {
  const [answer, A] = useState(-1);
  const reduced = useReducedMotion();
  return (
    <section className="hero">
      <div className="heroCopy">
        <p className="eyebrow">
          <i />
          模拟案例　/　01　数据许可
        </p>
        <h1>
          能下载，
          <br />
          就能用来<span>训练</span>吗？
        </h1>
        <p className="lead">
          一家 AI
          公司从小说平台批量下载作品。合同只写了“允许下载”，这些小说就能用于模型训练吗？
        </p>
        <div className="answers">
          {["可以直接用", "还要查授权"].map((t, i) => (
            <button
              className={answer === i ? "selected" : ""}
              aria-pressed={answer === i}
              onClick={() => A(i)}
              key={t}
            >
              <b>{i ? "B" : "A"}</b>
              {t}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {answer >= 0 ? (
            <motion.div
              className="answer"
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <strong>{answer ? "你抓住了关键。" : "下载条款还不够。"}</strong>
              依论文观点，平台须有权许可这部小说用于训练。平台无权时，还要查其他授权渠道。
              <div>
                <a href={url("argument") + "#C06"}>展开论证地图 →</a>　
                <a href={url("typology")}>改变事实 ↗</a>
              </div>
              <small>{notice}</small>
            </motion.div>
          ) : (
            <small>{notice}</small>
          )}
        </div>
      </div>
      <div className="illustration">
        <Field active={answer >= 0} />
        <div className="fig">
          <span>FIG. 01</span> 从作品副本到模型参数
        </div>
      </div>
    </section>
  );
}
