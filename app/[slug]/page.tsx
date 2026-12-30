import { entries, routes, url } from "../../lib/nav";
import { claims, cases, citations, sources } from "../../lib/content";
import { Graph } from "../../components/Graph";
import { Tree, Lab, Market, Ref } from "../../components/Experiments";
import { Pipeline, Matrix } from "../../components/Reading";
import Overview from "../../content/chapters/overview.mdx";
type Slug = keyof typeof routes;
type Props = { params: Promise<{ slug: Slug }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return entries.map(([slug]) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  return { title: routes[(await params).slug] };
}
function body(id: Slug) {
  switch (id) {
    case "argument":
      return (
        <Graph
          claims={claims}
          refs={Object.fromEntries(
            [...cases, ...citations].map((n) => [n.id, n.title]),
          )}
        />
      );
    case "pipeline":
      return <Pipeline />;
    case "reproduction":
      return <Matrix />;
    case "typology":
      return <Tree />;
    case "three-step":
      return <Lab />;
    case "market-dilution":
      return <Market />;
    case "cases":
      return cases.map((c) => (
        <article id={c.id} className="block" key={c.id}>
          <small>{c.region}</small>
          <h2>{c.title}</h2>
          <p>{c.facts}</p>
          <h3>{c.issue}</h3>
          <p>
            {c.id === "K3" ? "比较法参考" : "法院裁判"}　{c.ruling}
          </p>
          <p>本文用途与限度　{c.limit}</p>
          <details open>
            <summary>论文所引资料 · 正文段落 {c.para}</summary>
            {c.body}
          </details>
          <Ref n={c.id === "K1" ? 2 : c.id === "K2" ? 9 : 11} />
        </article>
      ));
    case "bibliography":
      return (
        <>
          <p>
            按绪论的讨论顺序排列。关系标签说明观点在本文论证中的用途。展开可核对原稿脚注。
          </p>
          {citations.map((c, i) => (
            <article className="block" key={c.id} id={c.id}>
              <small>
                {
                  [
                    "反方",
                    "反方",
                    "限定",
                    "支持",
                    "反方",
                    "支持",
                    "支持",
                    "支持",
                    "限定",
                    "限定",
                    "支持",
                    "支持",
                    "比较法",
                    "反方",
                    "支持",
                    "支持",
                  ][i]
                }
                　/　绪论 · 段落 {c.para}
              </small>
              <h2>{c.title}</h2>
              <p>
                {
                  [
                    "技术性利用侧重思想。",
                    "考察传播性对复制权范围的影响。",
                    "将技术附随性置于权利限制中评价。",
                    "稳定再现可以作为固定的线索。",
                    "以法定许可作为过渡或补充。",
                    "报酬分配到个人后所得有限。",
                    "过早定价可能妨碍市场形成。",
                    "交易困难、社会利益和激励影响要同时考虑。",
                    "区分定制、数据库与分散场景。",
                    "分析针对早期送审稿。",
                    "两项一般限制约束法定例外。",
                    "通过立法增设使用情形。",
                    "同类供给可能分流读者。",
                    "风格层面竞争留至第三步。",
                    "需求替代可进入第二步。",
                    "三项条件须累积满足。",
                  ][i]
                }
              </p>
              <details>
                <summary>原稿脚注</summary>
                {c.body}
              </details>
              {claims
                .filter((a) => a.relatedCitations.includes(c.id))
                .map((a) => (
                  <a key={a.id} href={url("argument") + "#" + a.id}>
                    → {a.id}　
                  </a>
                ))}
            </article>
          ))}
        </>
      );
    case "thesis":
      return (
        <>
          <Overview />
          <h2 id="versions">版本记录</h2>
          <p>
            v4.2　预答辩版，首次整理四章、12
            个命题与三组案例。尚无可核对的上一版，暂不标示论文改动。
          </p>
          <h2>原文索引</h2>
          <p>段落与字符从 0 起算，末位不含。脚注见文献与案例。仅展示节选。</p>
          {[
            ...claims.map((c) => ({
              id: c.id,
              title: c.sourceSection,
              quote: c.sourceQuote,
              span: c.sourceSpan!,
            })),
            ...sources.map((s) => ({
              id: "p" + s.para,
              title:
                s.para < 185 ? "第二章" : s.para < 241 ? "第三章" : "第四章",
              quote: s.quote,
              span: s.sourceSpan,
            })),
          ].map((o) => (
            <article className="block" id={o.id} key={o.id}>
              <small>
                {o.title}　§ {o.span.paragraph} [{o.span.start}, {o.span.end})
              </small>
              <blockquote>{o.quote}</blockquote>
              {o.id.startsWith("C") && (
                <a href={url("argument") + "#" + o.id}>返回 {o.id} ↗</a>
              )}
            </article>
          ))}
        </>
      );
    case "statute":
      return (
        <>
          <p>
            左栏按论文涉及的规范主题概括，右栏为作者拟议文本的节选。建议尚不能作为现行法援引。
          </p>
          <a href="https://www.ncac.gov.cn/xxfb/flfg/flfg_532/202103/t20210309_50530.html">
            国家版权局 · 核对《中华人民共和国著作权法》 ↗
          </a>
          {[
            [
              "适用范围",
              "第24条第1款列举可免许可、免报酬的情形。第13项指向法律、行政法规规定的其他情形。",
              [256, 257, 258, 259],
            ],
            ["排除情形", "第13项本身未设训练专属例外。", [260]],
            ["指明义务", "第24条要求指明作者姓名或者名称、作品名称。", [261]],
            [
              "两项一般限制",
              "作品的正常使用与著作权人合法权益仍受保护。",
              [262],
            ],
          ].map(([t, p, nums], i) => (
            <article
              className="block"
              id={i === 0 ? "S24" : undefined}
              key={String(t)}
            >
              <h2>{String(t)}</h2>
              <div className="grid2">
                <div>
                  <small>现行法 · 要旨</small>
                  {p}
                </div>
                <div className="callout">
                  <small>作者建议 · 实施条例拟增内容</small>
                  {(nums as number[]).map((n) => (
                    <p key={n}>
                      {sources.find((s) => s.para === n)?.quote}{" "}
                      <a href={url("thesis") + "#p" + n}>§{n}</a>
                    </p>
                  ))}
                </div>
              </div>
            </article>
          ))}
          {[
            ["10", "复制权"],
            ["29", "许可范围"],
            ["54", "损害赔偿"],
            ["59", "许可与例外的证明"],
          ].map(([n, t]) => (
            <p id={"S" + n} key={n}>
              第{n}条　{t}　
              <a
                href={
                  "https://www.ncac.gov.cn/xxfb/flfg/flfg_532/202103/t20210309_50530.html#:~:text=" +
                  t
                }
              >
                查阅法条 ↗
              </a>
            </p>
          ))}
        </>
      );
    case "evidence":
      return (
        <>
          <p>
            沿本文的三层结构，分别追问谁负最终证明责任、谁能提出证据、缺少证据会怎样。
          </p>
          {[
            [
              "侵权认定",
              "权利人",
              "权属资料、作品指纹、下载和入库记录",
              "复制事实仍不明，相关侵权主张不能成立。",
              "K1",
              2,
            ],
            [
              "合理使用抗辩",
              "主张例外的开发者",
              "授权询价、替代测试、市场资料。权利人应就具体稀释主张提出初步证据。",
              "不能仅凭权利人没有证明稀释就认定抗辩成立。",
              "K2",
              9,
            ],
            [
              "损害赔偿",
              "权利人",
              "购章和许可记录、对照组与期间，必要时查阅被告掌握的账簿。",
              "不能把行业整体下滑全部计入损失。数额难定时另查许可费等依据。",
              "K3",
              11,
            ],
          ].map(([t, w, e, r, k, n], i) => (
            <article key={t} className="block">
              <small>
                0{i + 1}　{w}
              </small>
              <h2>{t}</h2>
              <p>{e}</p>
              <p>证据不足　{r}</p>
              <a href={url("cases") + "#" + k}>关联案例 ↗　</a>
              <Ref n={+n} />
            </article>
          ))}
          <p className="callout">
            证明妨碍　无正当理由拒交资料，不利推断应限于该项资料能够证明的事实。提交资料的义务不当然改变最终证明责任。{" "}
            <a href={url("thesis") + "#p309"}>原文 ↗</a>
          </p>
        </>
      );
    case "licensing":
      return (
        <>
          <p>第三章第一节　哪种制度能处理数量庞大、权属分散的作品？</p>
          <div className="tablewrap">
            <table>
              <thead>
                <tr>
                  {["比较维度", "自愿许可", "法定许可", "合理使用"].map((t) => (
                    <th key={t}>{t}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["交易成本", "识别与谈判", "免逐件协商", "证明法定条件"],
                  [
                    "作者获酬",
                    "按约定",
                    "依法付酬，受分配成本影响",
                    "例外范围内免报酬",
                  ],
                  ["定价依据", "市场协商", "法定标准需基准", "无对价"],
                  [
                    "运行成本",
                    "确权与履约",
                    "统计、收费与分配",
                    "留存证据及审查",
                  ],
                  [
                    "适用场景",
                    "有效许可可得",
                    "有法定依据",
                    "符合法定情形及限制",
                  ],
                  [
                    "本文评价",
                    "有条件时优先",
                    "不宜普遍采用",
                    "建议有限补足许可障碍",
                  ],
                ].map((r) => (
                  <tr key={r[0]}>
                    {r.map((t) => (
                      <td key={t}>{t}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {[4, 7, 8].map((n) => (
            <article className="block" key={n}>
              <h2>{claims[n - 1].title}</h2>
              <p>{claims[n - 1].fullClaim}</p>
              <Ref n={n} />
            </article>
          ))}
        </>
      );
    case "questions":
      return (
        <>
          <p>
            以下是从论文抽出的研究问题，供进一步查证。尚无其他稿本可供版本比较。
          </p>
          {claims.map((c) => (
            <article key={c.id} id={c.id} className="block">
              <small>{c.id}　待验证</small>
              <h2>{c.openQuestions[0]}</h2>
              <p>{c.counterarguments[0]}</p>
              <Ref n={+c.id.slice(1)} />
            </article>
          ))}
        </>
      );
    case "glossary":
      return [
        ["非表达性使用", "主张训练着眼于思想或统计规律的利用方式。", 3],
        ["技术中间复制", "为后续运算而制作副本的过程。", 3],
        ["市场稀释", "同类生成内容可能分流原作读者及收入的现象。", 11],
        ["许可可得性", "有权主体能否以合理条件覆盖具体作品和用途。", 6],
        ["三步检验法", "特定情形、作品正常使用、权利人合法权益的累积审查。", 9],
        ["证明妨碍", "证据控制人无正当理由拒绝提交导致事实难以查明。", 12],
      ].map(([t, p, n]) => (
        <article className="block" key={t}>
          <h2>{t}</h2>
          <p>{p}</p>
          <Ref n={+n} />
        </article>
      ));
    case "about":
      return (
        <>
          <h2>罗思琪</h2>
          <p>上海财经大学法学院</p>
          <p>《人工智能数据训练的合理使用问题研究》v4.2 预答辩版</p>
          <p>
            本站将研究思路整理为模拟情境、论证地图和证据问题。研究观点属于作者，案例依原稿记载整理，比较法材料仅供对照。请以正式发布的法律文本、裁判和论文为准。
          </p>
          <h2>引用与隐私</h2>
          <p>
            引用时请标明作者、题名、版本和章节，勿将拟议条文作为正式法规。原稿未随站点发布。选择在浏览器内处理，深浅色偏好保存在本机。GitHub
            Pages 提供静态托管。
          </p>
          <a href={url("thesis")}>查看来源索引 →</a>
        </>
      );
  }
}
export default async function Topic({ params }: Props) {
  const { slug } = await params;
  const i = entries.findIndex(([k]) => k === slug),
    next = entries[(i + 1) % entries.length];
  return (
    <div
      data-pagefind-body
      className={"wrap topic " + (slug === "argument" ? "wide" : "")}
    >
      <a href={url()}>← 模拟案例</a>
      <p className="eyebrow">研究专题　/　{String(i + 1).padStart(2, "0")}</p>
      <h1>{routes[slug]}</h1>
      {body(slug)}
      <a className="next" href={url(next[0])}>
        继续阅读　{next[1]} →
      </a>
    </div>
  );
}
