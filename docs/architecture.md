# 阶段 A　训练复制的边界

以 v4.2 全稿为依据。首页以虚构案例引出第六个命题。黑体、留白、钴蓝，深色模式改用浅蓝。署名罗思琪，上海财经大学法学院。GitHub Pages 只发布研究节选，另在个人资料页置顶并放置 README 链接。

## 读者路径

访客先尝试回答“平台能提供数据，就能授权训练吗？”改变合同事实，再进入图谱对照不同理由。研究者可直接搜索命题编号、案名或概念。每个节点保留来源锚点，图形切换为列表后仍可阅读。小屏改为纵向阅读。

|分组|路由与页面|
|---|---|
|起点|/ 模拟案与三个入口，/thesis 论文结构和版本，/argument 命题与关联材料|
|复制与许可|/pipeline 四阶段，/reproduction 五种争议，/licensing 三种制度，/typology 类型化决策|
|审查|/three-step 事实实验，/market-dilution 因果链，/statute 法条对读，/evidence 证明责任|
|资料|/cases 案例，/bibliography 文献，/glossary 术语，/questions 开放问题，/about 作者与使用边界|

## 命题索引

|编号|问题|主要页面|正文定位|
|---|---|---|---|
|01|训练目的的作用|reproduction|二章三节|
|02|副本、临时数据与模型|pipeline|二章一、二节|
|03|非表达性使用与中间复制|reproduction|二章二节|
|04|法定许可的成本与定价|licensing|三章一节|
|05|特定风格模仿|typology|三章二节一|
|06|语料与授权的集中|typology|三章二节二|
|07|数据库型许可优先|licensing|三章二节二|
|08|分散型使用的三个条件|typology|三章二节三|
|09|法定列举的边界|statute|四章一节一、二|
|10|新增例外建议|statute|四章一节三|
|11|稀释的归因|three-step、market-dilution|四章二节|
|12|证据和风险|evidence|四章三节|

## 数据模型

content/claims.yaml 是可运行的完整示例。lib/schema.ts 校验命题。sourceSpan 使用原稿正文段落和字符的零基左闭右开区间，定位不受设备分页影响。confidence 只反映原文支持的直接程度。案件和文献按编号关联，同一事实仅维护一次。事实选项只在当前标签内计算。示例节选如下。

```yaml
id: C06
type: 本文主张
title: 数据集中，授权也集中吗？
status: core
confidence: high
confidenceBasis: 摘要直接表述
sourceSection: 摘要
sourceQuote: 语料集中并不意味着授权集中
sourceSpan: {paragraph: 40, start: 144, end: 157}
```

以数据文件自动定位的偏移为准。没有确切原文时只显示待补全，不从标题生成裁判意见或引文。

## 后续阶段

B 用静态导出和相对站点前缀，无服务端账号。C 抽取获准公开的短引，保留原文定位，原稿不进版本库。D 将选择、证据和相反观点分层，提供文字版。E 以构建、测试与线上核验为发布依据。访客不会看到原始文件、批注或学号。
