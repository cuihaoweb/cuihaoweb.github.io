# 崔浩 · 个人主页（cuihao-homepage）

Astro 静态站点：个人介绍 + 简历 PDF 在线预览与下载，面向 SEO 优化。构建产物为纯静态 HTML / CSS / 少量内联 JS，任意静态托管平台可直接部署。

## 常用命令

```bash
npm install        # 首次安装依赖
npm run dev        # 本地开发 http://localhost:4321
npm run build      # 构建静态产物到 dist/
npm run preview    # 预览 dist/ 产物
```

`dist/` 即最终部署目录。

## 部署（已配置，推送到 deploy 分支自动执行）

源码在 `cuihaoweb/cuihaoweb.github.io` 的 `deploy` 分支，`.github/workflows/deploy.yml` 构建一次后同时发布两处：

| 目标 | 地址 | 方式 |
|---|---|---|
| GitHub Pages | https://cuihaoweb.github.io/ | `actions/deploy-pages` |
| 远程服务器 | https://cuihao.codesapp.net/ | tar over ssh 到 nest-server `/var/www/cuihao-homepage`，nginx 反代 |

- nginx 配置入仓：`deploy/nginx/cuihao.codesapp.net.conf`（Cloudflare Flexible 回源到 80，与 `ai.codesapp.net` 同一模式）
- 服务器发布依赖仓库 secrets：`DEPLOY_SSH_KEY`（ed25519 私钥）、`DEPLOY_HOST`、`DEPLOY_USER`；公钥已写入 nest-server `authorized_keys`
- 两端相互独立：服务器发布失败不阻塞 Pages（`continue-on-error`）

## 目录结构

```
cuihao-homepage/
├── astro.config.mjs        # site 域名 + sitemap 集成（换域名只改这里）
├── public/                 # 原样拷贝进 dist/ 的静态资源
│   └── assets/
│       ├── og-image.png    # 1200×630 分享卡片图（源文件 og-image.html）
│       ├── icons/          # favicon.svg + apple-touch-icon（源文件 .html）
│       └── resume/         # 简历 PDF 原件 + 首页缩略图
├── src/
│   ├── data/               # ★ 所有文案与条目数据（改内容只动这里）
│   │   ├── site.ts         # 站点标题 / SEO 文案 / 导航 / 简历下载文件名
│   │   ├── profile.ts      # 个人信息、联系方式、教育经历
│   │   ├── skills.ts       # 技能卡片 + 技术栈标签
│   │   ├── experience.ts   # 工作经历时间线
│   │   ├── projects.ts     # 项目经历（工作中的项目）
│   │   ├── personalProjects.ts  # 个人项目（线上产品：链接、Hero 数据卡）
│   │   └── resume.ts       # 简历 PDF 地址 / 缩略图 / 页数
│   ├── components/         # 区块组件（Hero / Skills / Experience / Projects / PersonalProjects / Education / Resume / Contact）
│   │   ├── Section.astro   # 通用区块骨架（eyebrow + 标题 + 描述）
│   │   └── Icon.astro      # 内联 SVG 图标注册表
│   ├── layouts/Layout.astro# SEO head（meta/OG/JSON-LD）+ 导航 + 页脚
│   ├── pages/
│   │   ├── index.astro     # 首页：按顺序组装各区块
│   │   ├── 404.astro       # 404 页
│   │   └── robots.txt.ts   # robots.txt（构建期生成，sitemap 地址跟随 site）
│   └── styles/global.css   # 全部样式（响应式 + 暗色模式 + reduced-motion）
│                           # 交互脚本写在组件里：Layout.astro 管滚动动效 / 导航高亮 / 锚点滚动，
│                           # Resume.astro 管 PDF 惰性挂载
└── .legacy-original/       # 迁移前的纯手写版本，仅作比对保留，可随时删除
```

## 改内容怎么改

| 要改的东西 | 改哪个文件 |
|---|---|
| 加/改项目经历 | `src/data/projects.ts` 的 `items` 数组 |
| 加/改个人项目（线上产品） | `src/data/personalProjects.ts`（`online` 会自动出现在 Hero 按钮，`featured` 会自动出现在 Hero 数据卡） |
| 加/改工作经历 | `src/data/experience.ts` 的 `items` |
| 技能卡片 / 技术栈标签 | `src/data/skills.ts` |
| 联系方式 / 教育经历 / Hero 关键数据 | `src/data/profile.ts` |
| 页面标题、SEO 描述、导航项 | `src/data/site.ts` |
| 简历 PDF | 覆盖 `public/assets/resume/` 下的文件（保持文件名），必要时改 `resume.ts` |

文案里的 `<strong>` / `<em>` 标记会按 HTML 渲染（对应现有高亮样式）。

## SEO 实现清单

- 语义化 HTML：单 `<h1>`、`<section>` 分区、`<time datetime>`、dl/dt/dd 结构化内容
- meta：description / keywords / author / robots / theme-color / canonical（构建期由 `site` 派生）
- Open Graph + Twitter Card（微信、QQ 等分享卡片同样读取 og 字段）
- JSON-LD 结构化数据：`ProfilePage` + `WebSite` + `Person`（含 worksFor / alumniOf / knowsAbout）
- `robots.txt` + `sitemap-index.xml`（`@astrojs/sitemap` 构建期生成）+ 自定义 `404.html`
- 性能即 SEO：无外部请求、系统字体、单 CSS + 内联脚本；PDF（670KB）不在首屏加载，
  先展示缩略图封面，进入预览区或点击时才挂载真实 PDF

## 部署前必改：真实域名

只需要改 `astro.config.mjs` 的 `site` 一行：

```js
site: 'https://cuihao.dev',
```

canonical / og:url / og:image / twitter:image / JSON-LD / robots.txt / sitemap 全部自动跟随。

## 更新简历流程

1. 用新 PDF 覆盖 `public/assets/resume/cuihao-senior-frontend-resume.pdf`（保持文件名不变，外链不失效）
2. 重新生成缩略图并覆盖 `public/assets/resume/resume-preview.png`：

   ```bash
   qlmanage -t -s 1200 -o /tmp/qlout public/assets/resume/cuihao-senior-frontend-resume.pdf
   ```

3. 同步更新 `src/data/` 中的数字/经历文案，然后 `npm run build`

## 验证产物

`.verify/` 目录保存了迁移前的 DOM 断言契约与截图；迁移后产物与原版的比对记录也在该目录。
复验可直接运行 visual-verify skill 的 `dom-assert.mjs`。
