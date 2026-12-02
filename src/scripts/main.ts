/* 崔浩 · 个人主页交互脚本
    职责：滚动进场动效、导航高亮、PDF 内嵌预览（含移动端降级）、页脚年份。
    页面内容全部在 HTML 中，禁用 JS 不影响阅读与 SEO。
    原 js/main.js 等价迁移：模块由 Astro 打包并 defer 执行，DOM 此时已就绪。 */

/* 页脚年份 */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* 滚动进场动效 */
const revealEls = Array.from(document.querySelectorAll('.reveal'));
if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    revealEls.forEach((el) => revealObserver.observe(el));
} else {
    revealEls.forEach((el) => el.classList.add('visible'));
}

/* 导航高亮：滚动到对应区块时点亮导航项 */
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-links a'));
const sections = navLinks
    .map((link) => {
        const id = link.getAttribute('href') || '';
        return id.charAt(0) === '#' ? document.querySelector(id) : null;
    })
    .filter((el): el is Element => Boolean(el));

if ('IntersectionObserver' in window && sections.length) {
    const setActive = (id: string) => {
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
    };
    const navObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActive(entry.target.id);
            });
        },
        { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((section) => navObserver.observe(section));
}

/* 原生锚点跳转在部分浏览器下会「先按当前滚动位置平滑滚动、再跳到锚点」，
    出现先滚回顶部再往下冲的怪异效果。这里接管点击，自己平滑滚动到目标区块。 */
const prefersReducedMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const id = link.getAttribute('href');
        if (!id) return;
        const target = id === '#top' ? document.documentElement : id.length > 1 ? document.querySelector(id) : null;
        if (!target) return;
        event.preventDefault();
        const top = id === '#top' ? 0 : target.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        if (history.replaceState) history.replaceState(null, '', id);
        if (target instanceof HTMLElement && target.id) target.setAttribute('tabindex', '-1');
        (id === '#top' ? document.body : target).focus({ preventScroll: true });
    });
});

/* PDF 内嵌预览：
    - 桌面端用 <object> 原生内嵌，内置降级文案；
    - 移动端（iOS / Android 浏览器普遍不支持内嵌 PDF）换成
        「首页缩略图 + 打开/下载」的降级卡片，避免出现空白框。 */
const frame = document.getElementById('pdf-frame');
const pdfUrl = frame?.dataset.pdf ?? '';
const previewImage = frame?.dataset.preview ?? '';
const previewWebp = frame?.dataset.previewWebp ?? '';
const downloadName = frame?.dataset.download ?? 'resume.pdf';
const pages = Number(frame?.dataset.pages ?? 0) || 1;
const isMobile = /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent);

/* 缩略图用 <picture>：webp 体积约为 png 的 1/4，老浏览器自动回退 png。
   用 innerHTML 插入的 <picture> 在部分浏览器里不会触发预加载选择，
   所以这里直接建元素，两条 source 由浏览器自己挑。 */
const createPreviewPicture = (attrs: { loading?: 'lazy'; width?: number; height?: number }) => {
    const picture = document.createElement('picture');
    const addSource = (src: string) => {
        if (!src) return;
        const source = document.createElement('source');
        source.type = 'image/webp';
        source.srcset = src;
        picture.appendChild(source);
    };
    addSource(previewWebp);
    const img = document.createElement('img');
    img.src = previewImage;
    img.alt = '崔浩简历 PDF 首页缩略图';
    if (attrs.loading) img.loading = attrs.loading;
    if (attrs.width) img.width = attrs.width;
    if (attrs.height) img.height = attrs.height;
    picture.appendChild(img);
    return { picture, img };
};

if (frame && pdfUrl) {
    if (isMobile) {
        const fallback = document.createElement('div');
        fallback.className = 'pdf-fallback';
        fallback.innerHTML =
            '<p>移动端浏览器暂不支持内嵌 PDF 预览，可打开新窗口查看或直接下载。</p>' +
            '<div class="pdf-fallback-actions">' +
            `<a class="btn btn-primary" href="${pdfUrl}" target="_blank" rel="noopener">打开预览</a>` +
            `<a class="btn btn-ghost" href="${pdfUrl}" download="${downloadName}">下载 PDF</a>` +
            '</div>';
        const { picture, img } = createPreviewPicture({ loading: 'lazy' });
        fallback.prepend(picture);
        frame.appendChild(fallback);
        /* 缩略图缺失时隐藏，避免裂图 */
        img.addEventListener('error', () => {
            picture.style.display = 'none';
        });
    } else {
        /* 首屏只加载简历首页缩略图（体积小），点「在线预览」或滚动到该区块时再挂载真实 PDF，
            避免进站就下载 670KB 的 PDF 拖慢首屏。 */
        const cover = document.createElement('button');
        cover.type = 'button';
        cover.className = 'pdf-cover';
        cover.setAttribute('aria-label', `在线预览崔浩简历 PDF（共 ${pages} 页）`);
        cover.innerHTML =
            '<span class="pdf-cover-overlay">' +
            '<span class="pdf-cover-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg></span>' +
            `<span class="pdf-cover-text">点击在线预览简历 · 共 ${pages} 页</span>` +
            '</span>';
        cover.prepend(createPreviewPicture({ width: 848, height: 1200 }).picture);

        let mounted = false;
        const mountPdf = () => {
            if (mounted) return;
            mounted = true;
            const embed = document.createElement('object');
            embed.type = 'application/pdf';
            embed.data = pdfUrl + '#view=FitH';
            embed.setAttribute('aria-label', '崔浩简历 PDF 预览');
            embed.innerHTML =
                '<p class="pdf-cover-text">你的浏览器不支持内嵌 PDF 预览，' +
                `<a href="${pdfUrl}" target="_blank" rel="noopener">点此打开简历</a>，` +
                '或使用上方按钮下载。</p>';
            frame.appendChild(embed);
            cover.remove();
        };

        cover.addEventListener('click', mountPdf);
        frame.appendChild(cover);

        /* 滚动到预览区附近时自动挂载，读者不必再点一次 */
        const previewBtn = document.querySelector('a.btn-primary[href="#resume"]');
        previewBtn?.addEventListener('click', mountPdf);
        if ('IntersectionObserver' in window) {
            const pdfObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            mountPdf();
                            pdfObserver.disconnect();
                        }
                    });
                },
                { rootMargin: '200px 0px' },
            );
            pdfObserver.observe(frame);
        }
    }
}
