export const routes = {
  typology: "类型化决策树",
  argument: "论证地图",
  pipeline: "训练流程",
  reproduction: "复制权争议",
  licensing: "许可制度",
  "three-step": "三步检验法实验室",
  "market-dilution": "市场稀释",
  statute: "条文对照",
  evidence: "证明责任",
  cases: "案例展览馆",
  bibliography: "文献网络",
  glossary: "术语表",
  questions: "开放问题",
  thesis: "论文总览",
  about: "关于研究",
};
export const entries = Object.entries(routes);
export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const url = (path = "") => base + "/" + (path ? path + "/" : "");
export const notice = "仅用于研究展示，不构成法律意见";
