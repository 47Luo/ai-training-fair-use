import { url } from "../lib/nav";
const exhibits = [
  [
    "google",
    "Google 图书",
    "书店里，谁会只读三行就走？",
    "Authors Guild v. Google, Inc.",
    "美国第二巡回上诉法院 · 2015.10.16 · 13-4829",
    "图书馆把整本书交给 Google 扫描，读者输入关键词，却只能看到散落在书中的几个片段。对找一句引文的人来说，这或许已经够了。想读完一部小说的人，仍得另找一本书。",
    "法院考察了片段的长度、排列和检索限制，认可本案的合理使用。对于词典、食谱这类读一小段就可能满足需求的书，Google 还关闭了片段展示。",
    "如果读者只想知道一道菜要放多少盐，三行字可能已经替他省下买书的钱。衡量替代作用，得先弄清读者为什么打开这本书。",
    "https://law.justia.com/cases/federal/appellate-courts/ca2/13-4829/13-4829-2015-10-16.html",
    "warhol",
    "reproduction",
  ],
  [
    "warhol",
    "沃霍尔基金会",
    "同一幅肖像，挂在画廊和印上封面有何分别？",
    "Andy Warhol Foundation for the Visual Arts, Inc. v. Goldsmith",
    "美国最高法院 · 2023.05.18 · 21-869",
    "音乐人 Prince 去世后，杂志社为纪念专刊选了一幅橙色肖像。基金会收取了授权费，拍下原始照片的摄影师 Goldsmith 却没有。她自己也把艺人照片许可给杂志使用。",
    "最高法院聚焦基金会在 2016 年向杂志社发放的商业许可，认定合理使用第一项因素对基金会不利。判决特意保留了原作创作、展览等其他用途的评价。",
    "假如同一幅肖像出现在介绍版画工艺的教科书里，编辑原本会向谁购买配图？本文把讨论落到某一部作品的某一次使用，理由也在这里。",
    "https://www.supremecourt.gov/opinions/22pdf/21-869_87ad.pdf",
    "google",
    "licensing",
  ],
  [
    "K1",
    "美杜莎案",
    "从动画里截下来的画面，去了哪里？",
    "美杜莎角色模型著作权纠纷",
    "上海知识产权法院 · 二审 · （2025）沪73民终1189号",
    "一名用户截取动画中的角色画面，用这些图片训练了两款可供他人调用的模型，随后把模型发布到平台上。沿着图片一路追下去，既能找到保存素材的人，也能找到发布模型的人。",
    "据论文所引二审通报，法院维持原判，认定用户侵犯复制权和信息网络传播权，平台在本案中没有过错。",
    "假如模型从未上线，保存下来的训练图片该怎样评价？把时间往前拨到发布之前，才看得清输入端发生了什么。",
    "https://www.ipeconomy.cn/casereport/10695.html",
    "K2",
    "pipeline",
  ],
  [
    "K2",
    "奥特曼案",
    "权利人为什么只起诉平台？",
    "杭州互联网法院涉生成式人工智能平台信息网络传播权案",
    "杭州互联网法院 · 一审判决解析 · 2025.02",
    "有人上传角色图片做成模型，其他人选用模型，输入提示词就能生成相似图片。权利人起诉了提供这些功能的平台，法院于是要查平台对站内的传播活动知情到什么程度，又采取了哪些措施。",
    "杭州互联网法院认定平台就涉案图片的传播构成帮助侵权。读这份判决解析时，要把法官对训练的讨论同裁判实际处理的平台责任分开。",
    "同样有用户发布模型，为什么平台在两案中的处境不同？可以先对照平台曾经展示、推荐了什么，再看它有无机会制止传播。",
    "https://cs.zjol.com.cn/qlxzxd/yasf/202502/t20250214_30827030.shtml",
    "K1",
    "evidence",
  ],
  [
    "openai",
    "OpenAI 与 Microsoft",
    "如果在聊天框里就能读到报道",
    "The New York Times Company v. Microsoft Corporation et al.",
    "美国纽约南区联邦地区法院 · 2025.04.04 · 1:23-cv-11195 · 文书 514",
    "《纽约时报》在起诉材料中列举了一些对话，主张用户通过提示就可能让模型输出报道中的大段文字。对报社来说，读者还会不会点开原文，牵涉到订阅收入。对法官来说，当时先要决定的是哪些诉求可以继续审理。",
    "法院在解释对驳回动议的处理时，认为有关帮助侵权的指控足以进入后续审理。这份意见没有判定 OpenAI 已侵权，也没有认定报社已证明订户流失。",
    "如果回答照录原文，可以把回答与报道逐段对照。若读者改看一篇措辞完全不同的报道，逐段比对还能告诉我们多少？",
    "https://law.justia.com/cases/federal/district-courts/new-york/nysdce/1%3A2023cv11195/612697/514/",
    "K3",
    "evidence",
  ],
  [
    "bartz",
    "Anthropic",
    "今天的读者，明天的竞争对手？",
    "Bartz v. Anthropic PBC",
    "美国加州北区联邦地区法院 · 2025.06.23 · 3:24-cv-05417-WHA · 文书 231",
    "作者担心，开发者拿他们的书训练模型，今后市场上会涌现许多与他们争夺读者的作品。Alsup 法官想到的是另一种熟悉的情形，今天读这些书的人，明天也可能成为作家。",
    "法院在这份简易判决命令中认定涉案训练构成合理使用。至于为建立常备书库而下载盗版书的行为，法院没有因为日后可能用于训练就一并认可。",
    "开发者如果已经买下纸书，这会改变你对哪一步的评价？再把问题交给两天后审理 Meta 案的法官，看看他为什么特别关心新书问世的速度。",
    "https://cases.justia.com/federal/district-courts/california/candce/3%3A2024cv05417/434709/231/0.pdf",
    "K3",
    "pipeline",
  ],
  [
    "K3",
    "Meta",
    "当书架一夜之间被填满",
    "Kadrey v. Meta Platforms, Inc.",
    "美国加州北区联邦地区法院 · 2025.06.25 · 3:23-cv-03417-VC · 文书 598",
    "设想一家书店每天能陈列的新书只有几十本。即便新来的每一本都用了自己的措辞，只要数量足够多，读者也可能再没机会看见原来的书。Chhabria 法官讨论的市场稀释，可以这样理解。",
    "法院认为这种间接替代值得考察，但就参加此次简易判决程序的作者提交的材料而言，证据不足以支持其市场损害主张。法院在涉案训练的合理使用问题上支持了 Meta。",
    "把书店换成连载平台，后台能列出每一本书被推荐了多少次。要证明有人因此放弃付费，还缺哪张表？",
    "https://law.justia.com/cases/federal/district-courts/california/candce/3%3A2023cv03417/415175/598/",
    "bartz",
    "market-dilution",
  ],
];
export function Gallery({ notes }: { notes: { id: string; body: string }[] }) {
  return (
    <div className="museum">
      <p>
        假如今晚你没有买下一章，是因为在别处读到了原文，还是因为另一个故事也足够好看？两种情形落在作者的账单上，都是少了一笔收入。沿着七件案子走一圈，看看法官怎样分辨其中的差别。
      </p>
      <div className="shelves">
        {["读者买的是什么", "谁把作品带到网上", "当模型也会写作"].map(
          (s, i) => (
            <div key={s}>
              <i>0{i + 1}</i>
              <h2>{s}</h2>
              {exhibits
                .slice(i * 2, i === 2 ? 7 : i * 2 + 2)
                .map(([id, name]) => (
                  <a key={id} href={"#" + id}>
                    {name} ↘
                  </a>
                ))}
            </div>
          ),
        )}
      </div>
      <small>
        中国案件据论文及公开裁判资料整理。美国案件供比较研究，日期对应所展文书。各展项的设问与读后讨论由本站撰写。
      </small>
      {exhibits.map(
        (
          [
            id,
            name,
            title,
            full,
            date,
            facts,
            ruling,
            question,
            source,
            pair,
            path,
          ],
          i,
        ) => {
          const note = notes.find((n) => n.id === id);
          return (
            <article key={id} id={id}>
              <div>
                <small>
                  展品 0{i + 1}　 /　 {name}
                </small>
                <h2>{title}</h2>
                <p>{facts}</p>
                <p>{ruling}</p>
                <details>
                  <summary>留给读者的问题</summary>
                  <p>{question}</p>
                  <a href={url(path)}>回到论文专题 →</a>
                </details>
              </div>
              <aside>
                <strong>{full}</strong>
                <p>{date}</p>
                <a href={source} target="_blank" rel="noreferrer">
                  {id === "K1"
                    ? "判决转载"
                    : id === "K2"
                      ? "法院解析"
                      : "裁判文书"}{" "}
                  ↗
                </a>
                {note && (
                  <details>
                    <summary>论文注释</summary>
                    {note.body}
                  </details>
                )}
                <a className="pair" href={"#" + pair}>
                  对读 · {exhibits.find((n) => n[0] === pair)?.[1]} →
                </a>
                <a href="#hall">回展厅目录 ↑</a>
              </aside>
            </article>
          );
        },
      )}
      <a className="pair" href={url() + "#part3"}>
        回到《夜航来信》，看看读者的购章记录 →
      </a>
    </div>
  );
}
