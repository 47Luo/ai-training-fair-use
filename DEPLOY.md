# 部署与预览

在 GitHub 仓库 Settings → Pages 中选择 GitHub Actions。主分支更新将触发 .github/workflows/pages.yml。脚本先跑单元测试、静态导出与内部链接检查，再提交 out 产物。[GitHub Pages 官方工作流说明](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

下列命令可在本地复现公开版。

```sh
export SITE_MODE=public
export INDEX_SITE=yes
export NEXT_PUBLIC_BASE_PATH=/ai-training-fair-use
pnpm build
pnpm smoke
node scripts/preview.mjs
```

默认 local/private 仅用于本地，显示预览水印并要求搜索引擎不要收录。打印保留来源水印。私密模式没有身份认证能力，不能把未公开资料交给公开托管或放进公共仓库。公开版只含获准发布的短引。若改为独立域名根目录，清空 NEXT_PUBLIC_BASE_PATH，再重建搜索索引。若停止收录，移除 INDEX_SITE 并重新构建，既有缓存不一定即时移除。

发布后核对首页、/argument/#C06、/typology/ 和搜索。需要回退时，对有问题的发布提交创建反向提交并重新部署，保留溯源记录。
