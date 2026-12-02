# 崔浩 · 个人主页（cuihao-homepage）

纯静态个人介绍页：个人介绍 + 简历 PDF 在线预览与下载，面向 SEO 优化。零构建、零运行时依赖，任意静态托管平台可直接部署。

## 目录结构

```
cuihao-homepage/
├── index.html              # 单页全部内容 + SEO meta + JSON-LD 结构化数据
├── 404.html                # 404 页（noindex）
├── robots.txt              # 爬虫规则 + sitemap 地址
├── sitemap.xml             # 站点地图
├── css/style.css           # 全部样式（响应式 + 暗色模式 + reduced-motion）
├── js/main.js              # 滚动动效 / 导航高亮 / 锚点滚动 / PDF 惰性挂载
└── assets/
    ├── og-image.png        # 1200×630 分享卡片图（源文件 og-image.html）
    ├── og-image.html       # og-image 源模板（改文案后重新截图即可）
    ├── icons/              # favicon.svg + apple-touch-icon（源文件 .html）
    └── resume/
        ├── cuihao-senior-frontend-resume.pdf   # 简历原件
        └── resume-preview.png                  # 简历首页缩略图（封面/移动端降级用）
```

## 本地预览

```bash
cd cuihao-homepage
python3 -m http.server 8088
# 打开 http://127.0.0.1:8088
```

直接双击 index.html（file://）也能看，PDF 内嵌预览部分浏览器在 file:// 下受限，建议起本地服务。

## SEO 实现清单

- 语义化 HTML：单 `<h1>`、`<section>` 分区、`<time datetime>`、dl/dt/dd 结构化内容
- meta：description / keywords / author / robots / theme-color / canonical
- Open Graph + Twitter Card（微信、QQ 等分享卡片同样读取 og 字段）
- JSON-LD 结构化数据：`ProfilePage` + `WebSite` + `Person`（含 worksFor / alumniOf / knowsAbout）
- `robots.txt` + `sitemap.xml` + 自定义 `404.html`
- 性能即 SEO：无外部请求、系统字体、单 CSS/JS；PDF（670KB）不在首屏加载，
  先展示 12KB 缩略图封面，进入预览区或点击时才挂载真实 PDF

## 部署前必改：真实域名

当前所有 SEO 配置使用占位域名 `cuihao.example.com`，部署后全局替换：

| 文件 | 位置 |
|---|---|
| index.html | `<link rel="canonical">`、og:url、og:image、twitter:image、JSON-LD 中所有 URL |
| robots.txt | `Sitemap:` 行 |
| sitemap.xml | `<loc>` 与 lastmod |

```bash
# 假设域名是 https://cuihao.dev
grep -rl 'cuihao.example.com' index.html robots.txt sitemap.xml | xargs sed -i '' 's|cuihao.example.com|cuihao.dev|g'
```

## 部署方式（任选）

- **Vercel / Netlify**：拖拽目录或连 Git 仓库，零配置
- **GitHub Pages**：推送到仓库后开启 Pages，建议加 `CNAME` 文件
- **自有服务器 / nginx**：整目录拷贝即可；建议 nginx 对 PDF 配 `accept-ranges`（默认支持）

## 更新简历流程

1. 用新 PDF 覆盖 `assets/resume/cuihao-senior-frontend-resume.pdf`（保持文件名不变，外链不失效）
2. 重新生成缩略图：`qlmanage -t -s 1200 -o /tmp/qlout assets/resume/cuihao-senior-frontend-resume.pdf`，
   然后把产物复制为 `assets/resume/resume-preview.png`
3. 同步更新 index.html 中的数字/经历文案与 sitemap 的 lastmod

## 验证产物

`.verify/` 目录保存了 DOM 断言契约（checkpoint-1.json，6/6 通过）、控制台检查与各状态截图，
复验可直接运行 visual-verify skill 的 `dom-assert.mjs`。
