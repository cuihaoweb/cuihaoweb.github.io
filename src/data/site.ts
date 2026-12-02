/**
 * 站点级配置：标题、SEO 文案、分享卡片。
 * 部署域名不在这里改 —— 去astro.config.mjs 的 site 字段（全站唯一入口）。
 */

export interface SiteMeta {
    /** 浏览器标签页标题 */
    title: string;
    /** meta description */
    description: string;
    /** meta keywords（逗号分隔字符串） */
    keywords: string;
    /** 分享卡片（og / twitter）文案 */
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
    ogImageWidth: number;
    ogImageHeight: number;
    ogSiteName: string;
}

export interface NavItem {
    label: string;
    href: string;
}

export const site = {
    lang: 'zh-CN',
    name: '崔浩',
    /** 导航栏副标题 */
    roleShort: '高级前端工程师',
    meta: {
        title: '崔浩 | 高级前端工程师 · 5年经验 · 个人介绍与简历下载',
        description:
            '崔浩，高级前端工程师，5 年经验，现居北京，就职于百度·本地生活。专注 React / Vue / TypeScript 技术栈、性能优化、前端工程化与 AI 智能体对话场景前端开发。在线预览或下载个人简历 PDF。',
        keywords:
            '崔浩,高级前端工程师,前端工程师,个人主页,简历,React,Vue,TypeScript,性能优化,前端工程化,AI应用前端,Node.js,百度',
        ogTitle: '崔浩 | 高级前端工程师 · 个人介绍与简历下载',
        ogDescription:
            '5 年复杂 B/C 端与 AI 智能体对话场景前端开发经验，专注性能优化与前端工程化，现就职于百度·本地生活。',
        ogImage: '/assets/og-image.jpg',
        ogImageWidth: 1200,
        ogImageHeight: 630,
        ogSiteName: '崔浩的个人主页',
    } satisfies SiteMeta,
    /** 顶部导航（锚点顺序即页面区块顺序） */
    nav: [
        { label: '能力', href: '#skills' },
        { label: '经历', href: '#experience' },
        { label: '项目', href: '#projects' },
        { label: '作品', href: '#personal' },
        { label: '简历', href: '#resume' },
        { label: '联系', href: '#contact' },
    ] satisfies NavItem[],
    /** 简历 PDF 下载时的文件名 */
    resumeDownloadName: '崔浩-高级前端工程师-简历.pdf',
};
