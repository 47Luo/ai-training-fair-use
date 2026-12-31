# 训练复制的边界

**The Boundaries of Training Copying**  
罗思琪 · 上海财经大学法学院

[读者去了哪里？](https://47luo.github.io/ai-training-fair-use/)　[案例展览馆](https://47luo.github.io/ai-training-fair-use/cases/)　[探索论证地图](https://47luo.github.io/ai-training-fair-use/argument/)　[进入三步检验法实验室](https://47luo.github.io/ai-training-fair-use/three-step/)

[![模拟案例首屏，读者去了哪里？](docs/preview.png)](https://47luo.github.io/ai-training-fair-use/)

[下载单文件离线演示](./训练复制的边界-离线演示.html)　保存后用浏览器打开，无需安装开发环境。

## 读者去了哪里？

《夜航来信》的作者在一本 AI 写的小说下面认出了老读者的头像。她当月的稿费恰好少了两成。沿着这封虚构的来信，你可以核对两种分账方式，查阅阅读记录，追问什么证据才能把读者分流跟一次具体的训练复制联系起来。

网站根据《人工智能数据训练的合理使用问题研究》整理。16 个页面覆盖 12 个核心命题、7 件展览案例与 16 条参考资料。研究节选仅用于学术展示，不构成法律意见。

## 研究路径

- [案例展览馆](https://47luo.github.io/ai-training-fair-use/cases/)　从 Google 图书案与沃霍尔案读起，对照美杜莎案与奥特曼案，再看 OpenAI、Anthropic 和 Meta 相关诉讼中的争议。

- [训练流程](https://47luo.github.io/ai-training-fair-use/pipeline/)　从下载副本到参数留存，追踪作品在各环节的存在形式。
- [类型化决策树](https://47luo.github.io/ai-training-fair-use/typology/)　比较定制型、数据库型和分散型训练。
- [市场稀释](https://47luo.github.io/ai-training-fair-use/market-dilution/)　逐步检验同类生成内容与读者分流的因果关系。
- [条文对照](https://47luo.github.io/ai-training-fair-use/statute/)　区分现行法要旨与作者的立法建议。
- [证据结构](https://47luo.github.io/ai-training-fair-use/evidence/)　分别考察侵权认定、合理使用抗辩和损害赔偿。

## 本地运行

[下载完整项目源码与文档](./训练复制的边界-源码.zip)，解压后进入包含 package.json 的目录。使用 Node.js 24 与 pnpm 11.25.0。

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm test
pnpm build
pnpm smoke
node scripts/preview.mjs
```

打开 http://127.0.0.1:4192/ 。Playwright 默认使用本机 Chrome。项目使用 Next.js、TypeScript、Tailwind、MDX、D3、Framer Motion、Radix UI、Zod 和 Pagefind。

[研究结构与命题索引](docs/architecture.md)　[发布说明](DEPLOY.md)　[内容维护与引用核查](docs/editor.md)

## 引用与隐私

引用时请注明作者、题名和章节。代码包包含原文定位和脚注核验脚本，未附论文原稿。推演均在浏览器本地完成。
