import "./style.css";
import { entries, url } from "../lib/nav";
import { Header } from "../components/Shell";
export const metadata = {
  title: {
    default: "训练复制的边界 · 罗思琪",
    template: "%s · 训练复制的边界",
  },
  description:
    "以上海财经大学法学院罗思琪的研究为基础，推演生成式 AI 数据训练的著作权问题。",
  robots: { index: process.env.INDEX_SITE === "yes", follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body
        data-mode={process.env.SITE_MODE === "public" ? "public" : "private"}
      >
        <a className="skip" href="#main">
          跳到正文
        </a>
        <Header />
        <noscript>
          <details className="wrap">
            <summary>文字目录与模拟案例解读</summary>
            <p>
              下载授权范围须与训练用途分别核对。本文建议先查平台授权，再查其他渠道。
            </p>
            {entries.map(([k, v]) => (
              <a className="row" href={url(k)} key={k}>
                {v}
              </a>
            ))}
          </details>
        </noscript>
        <main id="main">{children}</main>
        <footer>
          <span>罗思琪　上海财经大学法学院</span>
          <span>仅用于研究展示，不构成法律意见</span>
          <a href="https://github.com/47Luo/ai-training-fair-use">GitHub ↗</a>
        </footer>
      </body>
    </html>
  );
}
