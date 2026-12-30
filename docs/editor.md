# 编辑与核查

1. 仅在本地读取原稿。用零基正文段落及左闭右开字符范围给每条摘录定位。content 内的 YAML 采用兼容 JSON 的写法。lib/schema.ts 负责验证。未获取原文时用 placeholder 并保留空引文、空定位，勿从目录补足结论。
2. 对照 claims.yaml、sources.yaml 核实原句。cases.yaml 和 citations.yaml 的脚注按所在段落核验。安装 python-docx 后在本地运行 `python3 scripts/check-sources.py "原稿路径"`。确认案号、国家、裁判与作者评价的界限。现行法要旨对照[国家版权局](https://www.ncac.gov.cn/xxfb/flfg/flfg_532/202103/t20210309_50530.html)核查。
3. 更新章节梗概、版本和最后核对日期。检查 lib/tree.ts 与 components/Experiments.tsx 的规则和证据提示。用 `git diff -- content` 逐行核对变化。仅 v4.2 有可核对文本，本站没有虚构前一稿。
4. 运行 README 中的检查。检查静态目录无原稿、学号和批注。自动化扫描之外，需人工复查键盘焦点、深浅色、放大及小屏。

## 两分钟演示

首页选“还要查授权”，进入 C06。点 C07 与 C08 比较两类训练，再把许可事实换成“证据不足”。打开三步检验法，勾选“模型未复现原作”和“大量同类生成内容”。拖动市场供给滑块，观察读者分流仍然缺少何种证据。最后核对第四章建议条文和证明责任。
