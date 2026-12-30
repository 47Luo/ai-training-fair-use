import { Intro } from "../components/Intro";
import { url } from "../lib/nav";
export default function Home() {
  return (
    <div className="wrap home" data-pagefind-body>
      <Intro />
      <section className="explore">
        <p className="eyebrow">研究路径　/　EXPLORE</p>
        <div className="paths">
          {[
            ["argument", "论证地图", "12 个命题，从复制事实到证明责任"],
            ["pipeline", "训练流程", "追踪作品在四个技术环节中的形态"],
            ["typology", "类型化决策树", "改变授权条件，比较三类训练"],
          ].map(([link, t, sub], i) => (
            <a href={url(link)} key={link}>
              <span>0{i + 1}</span>
              <h2>
                {t}
                <b>↗</b>
              </h2>
              <p>{sub}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="author">
        <div>
          <p className="eyebrow">生成式 AI 数据训练的著作权论证实验室</p>
          <h2>
            开发者为训练模型复制他人作品，在何种条件下可以不经许可、不支付报酬？
          </h2>
        </div>
        <div>
          <p>罗思琪　上海财经大学法学院</p>
          <a href={url("thesis")}>v4.2 预答辩版　查看更新记录 ↗</a>
        </div>
      </section>
    </div>
  );
}
