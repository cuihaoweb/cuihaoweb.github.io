/**
 * 工作经历时间线。
 * 条目文案支持 <strong> 标记（对应样式里的 .timeline-list strong），由 set:html 渲染。
 */

export interface TimelineItem {
    company: string;
    /** time datetime 属性值，如 2024-01；未结束留空表示「至今」 */
    from: string;
    to: string;
    role: string;
    points: string[];
}

export const experience = {
    eyebrow: '工作经历',
    title: '职业发展路径',
    desc: '从可视化建站平台到本地生活智能体，一路深耕复杂业务与 AI 对话场景。',
    items: [
        {
            company: '百度 · 本地生活',
            from: '2024-01',
            to: '',
            role: '高级前端工程师 · 智能问答与对话业务',
            points: [
                '面向 C 端智能问答与对话业务场景，负责「本地生活小助手」与「店铺会员小助手」建设与迭代，自研通用 BOT 对话框架支撑 8 个业务方快速接入，推动商家提问自动解决率达到 <strong>85.6%</strong>。',
                '负责图文 / 视频页性能治理，建立页面级性能监控指标体系，通过图片压缩、按需加载、HTTP 缓存与 CDN 调度组合优化，首屏可见时间降低约 <strong>29%</strong>（2.8s → 2.0s）。',
                '搭建本地生活流量全链路转化漏斗监控体系，覆盖检索召回、详情跳转、卡片曝光、点击转化全环节，定位核心流失节点并推动召回策略与详情页交互优化，推动流量宝业务日均收益从 <strong>2 千元提升至 1 万元</strong>。',
            ],
        },
        {
            company: '百度 · 基木鱼',
            from: '2021-07',
            to: '2024-01',
            role: '前端工程师 · 可视化建站与落地页平台',
            points: [
                '负责 B 端可视化建站编辑器核心功能建设，支撑页面搭建、组件配置、物料接入等能力，服务商家零代码自助建站场景。',
                '负责 C 端落地页构建发布链路中组件级构建、版本管理与一键回滚能力建设，支撑<strong>上千个业务组件独立发布</strong>，提升多团队并行开发效率。',
            ],
        },
    ] satisfies TimelineItem[],
};
