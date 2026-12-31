# aha.rhsphere.com

基于 Astro 与 Tailwind CSS 构建的常青个人主页与实验游乐场。

## 常用命令

```bash
npm install
npm run dev      # 本地预览 http://localhost:4321
npm run new "标题" # 一键在 src/content/notes/ 生成新随笔 Markdown
npm run build    # 构建静态产物至 dist/
```

## 日常维护入口

- 修改个人简介、社交链接、纪念日时间戳、精选仓库与书签编辑 `src/config/site.ts`
- 写新随笔只需运行 `npm run new "随笔标题"`（或直接在 `src/content/notes/` 下新建 `.md` 文件），`draft: true` 时仅本地可见，推送后线上会自动展示所有 `draft: false` 的随笔
- 新增独立单页实验可在 `src/pages/lab/` 下新建 `.astro` 文件或将单文件 `.html` 放入 `public/lab/`，再把入口加到 `src/config/site.ts` 的 `labs` 列表中
- 推送到 `main` 分支后，GitHub Actions 会自动编译并将静态产物发布至 `master` 分支
