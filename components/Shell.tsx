"use client";
import { useState, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { base, entries, url } from "../lib/nav";
import { usePathname } from "next/navigation";
export function Header() {
  const [dark, D] = useState(false),
    [q, Q] = useState(""),
    [results, R] = useState<{ url: string; label: string }[]>([]),
    [hint, H] = useState("");
  const path = usePathname();
  useEffect(() => {
    const b = localStorage.getItem("paper") === "night";
    D(b);
    document.documentElement.dataset.theme = b ? "night" : "day";
  }, []);
  useEffect(() => {
    let alive = true;
    const timer = setTimeout(async () => {
      if (!q.trim()) {
        R([]);
        H("");
        return;
      }
      try {
        const file = base + "/pagefind/pagefind.js";
        const index = await import(/* webpackIgnore: true */ file);
        const found = await index.search(q);
        const data = await Promise.all(
          found.results.slice(0, 8).map((v: any) => v.data()),
        );
        if (alive) {
          R(data.map((r: any) => ({ url: r.url, label: r.meta.title })));
          H(data.length ? "搜索结果" : "未找到相关段落");
        }
      } catch {
        if (alive) H("开发模式仅筛选目录，构建后支持全文检索。");
      }
    }, 180);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [q]);
  return (
    <header>
      <div className="wrap head">
        <a className="brand" href={url()}>
          <svg width="29" height="30" viewBox="0 0 30 30" aria-hidden>
            <path
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              d="M2 5h16v21H2zM9 2h18v20H9z"
            />
          </svg>
          训练复制的边界
        </a>
        <nav>
          {[
            ["argument", "论证地图"],
            ["three-step", "实验室"],
            ["cases", "案例展览馆"],
            ["thesis", "论文"],
          ].map(([id, title]) => (
            <a
              key={id}
              aria-current={path.includes("/" + id) ? "page" : undefined}
              href={url(id)}
            >
              {title}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            aria-label="切换深浅色"
            aria-pressed={dark}
            onClick={() => {
              D(!dark);
              document.documentElement.dataset.theme = dark ? "day" : "night";
              localStorage.setItem("paper", dark ? "day" : "night");
            }}
          >
            {dark ? "☼" : "◐"}
          </button>
          <Dialog.Root>
            <Dialog.Trigger className="menu" aria-label="搜索与目录">
              <svg
                width="18"
                height="18"
                viewBox="0 0 20 20"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
              >
                <circle cx="8" cy="8" r="6" />
                <path d="M12 12l6 6" />
              </svg>
              目录
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="veil" />
              <Dialog.Content aria-describedby={undefined} className="dialog">
                <Dialog.Title>搜索与目录</Dialog.Title>
                <Dialog.Close className="close" aria-label="关闭">
                  ×
                </Dialog.Close>
                <input
                  placeholder="查找命题、案例、作者…"
                  aria-label="关键词"
                  value={q}
                  onChange={(e) => Q(e.target.value)}
                />
                <small aria-live="polite">{hint}</small>
                {q &&
                  results.map((r) => (
                    <a className="row" key={r.url} href={r.url}>
                      {r.label} ↗
                    </a>
                  ))}
                <div className="grid2">
                  {entries
                    .filter(([, v]) => v.includes(q))
                    .map(([k, v]) => (
                      <a key={k} className="row" href={url(k)}>
                        {v} ↗
                      </a>
                    ))}
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
