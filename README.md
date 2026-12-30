# 训练复制的边界

**The Boundaries of Training Copying**  
罗思琪 · 上海财经大学法学院

[体验模拟案例](https://47luo.github.io/ai-training-fair-use/)　[探索论证地图](https://47luo.github.io/ai-training-fair-use/argument/)　[进入三步检验法实验室](https://47luo.github.io/ai-training-fair-use/three-step/)

[![模拟案例首屏，能下载就能用来训练吗？](docs/preview.png)](https://47luo.github.io/ai-training-fair-use/)

[下载单文件离线演示](./训练复制的边界-离线演示.html)　保存后用浏览器打开，无需安装开发环境。

## 能下载，就能用来训练吗？

小说平台允许批量下载，合同却没有提到模型训练。从这个模拟案例开始，你可以改变许可条件，梳理需要查证的事实，并对照论文中的原文和不同观点。

网站根据《人工智能数据训练的合理使用问题研究》v4.2 预答辩版整理。16 个页面覆盖 12 个核心命题、3 组案例与 16 条参考资料。研究节选仅用于学术展示，不构成法律意见。

## 研究路径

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

引用时请注明作者、题名、版本和章节。代码包包含原文定位和脚注核验脚本，未附论文原稿。推演均在浏览器本地完成。
