/**
 * 个人基础信息：Hero 区、联系方式、教育经历、JSON-LD 结构化数据。
 */

/** Hero 上的三个小徽章（地点 / 年限 / 公司） */
export interface HeroChip {
    icon: 'map-pin' | 'briefcase' | 'star';
    text: string;
}

/** Hero 底部的关键数据卡片 */
export interface HeroStat {
    label: string;
    value: string;
    note: string;
}

export interface HeroAction {
    icon: 'file-text' | 'download' | 'mail' | 'external';
    label: string;
    href: string;
    /** 带 download 属性的下载链接 */
    download?: string;
}

export interface ContactItem {
    icon: 'mail' | 'phone' | 'map-pin';
    label: string;
    value: string;
    /** 不带链接的展示卡（如城市）留空 */
    href?: string;
}

export interface Education {
    school: string;
    major: string;
    /** time datetime 属性值，如 2017-09 */
    from: string;
    to: string;
}

export const profile = {
    /** 导航品牌区显示的名片 */
    brand: { name: '崔浩', sub: '· 高级前端工程师' },

    hero: {
        badge: '你好，我是',
        name: '崔浩',
        role: '高级前端工程师',
        /** tagline 支持 <em> 强调标记，由 set:html 渲染 */
        tagline:
            '5 年前端经验，百度背景。专注 <em>AI 智能体对话</em>、复杂 B/C 端<em>性能优化</em>与前端工程化，独立上线 AI 知识库问答产品。',
        chips: [
            { icon: 'map-pin', text: '现居北京' },
            { icon: 'briefcase', text: '5 年工作经验' },
            { icon: 'star', text: '百度 · 本地生活' },
        ] satisfies HeroChip[],
        actions: [
            { icon: 'file-text', label: '在线预览简历', href: '#resume' },
            {
                icon: 'download',
                label: '下载 PDF 简历',
                href: '/assets/resume/cuihao-senior-frontend-resume.pdf',
                download: '崔浩-高级前端工程师-简历.pdf',
            },
            { icon: 'mail', label: '邮箱联系', href: 'mailto:1791083815@qq.com' },
        ] satisfies HeroAction[],
        stats: [
            { label: '工作经验', value: '5 年+', note: '复杂 B/C 端与 AI' },
            { label: '组件级发布', value: '1000+', note: '多团队并行 · 一键回滚' },
            { label: '首屏优化', value: '↓ 29%', note: '2.8s → 2.0s' },
            { label: 'AI 应用前端', value: '全链路', note: 'SSE 流式 · 虚拟滚动' },
        ] satisfies HeroStat[],
    },

    contact: {
        eyebrow: '联系我',
        title: '期待与你合作',
        desc: '如果有合适的机会或想交流的技术话题，欢迎随时联系。',
        items: [
            { icon: 'mail', label: '邮箱', value: '1791083815@qq.com', href: 'mailto:1791083815@qq.com' },
            { icon: 'phone', label: '电话', value: '15029164478', href: 'tel:+8615029164478' },
            { icon: 'map-pin', label: '城市', value: '北京' },
        ] satisfies ContactItem[],
    },

    education: {
        eyebrow: '教育背景',
        title: '教育经历',
        school: '西安科技大学',
        major: '电子信息工程 · 本科',
        from: '2017-09',
        to: '2021-07',
    } satisfies Education & { eyebrow: string; title: string },

    /** JSON-LD Person.knowsAbout：建议与技能卡片、技术栈标签保持一致 */
    knowsAbout: [
        'React', 'Vue', 'TypeScript', '性能优化', '前端工程化',
        'Webpack', 'Vite', '微前端', 'SSR', '预渲染',
        'AI 应用前端', 'SSE 流式对话', '虚拟滚动',
        'Node.js', 'BFF', 'Redis', 'PostgreSQL', 'Docker',
    ],
};
