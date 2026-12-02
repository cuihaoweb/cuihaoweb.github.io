/**
 * 能力概览：技能卡片 + 技术栈标签。
 * 定稿口径：以前端为主线，服务端 / 数据库 / 部署作为 AI 全栈项目补充。
 * 图标名对应 src/components/Icon.astro 里的注册表。
 */

export interface SkillCard {
    icon: 'code' | 'zap' | 'layers' | 'message-circle' | 'star' | 'server' | 'database';
    title: string;
    description: string;
}

export const skills = {
    eyebrow: '核心能力',
    title: '以前端为主',
    desc: '从复杂业务前端、性能治理到智能体对话应用，覆盖前端研发全链路；服务端、数据库与部署能力作为 AI 全栈项目补充。',
    cards: [
        {
            icon: 'code',
            title: '前端开发',
            description:
                '熟练使用 React、Vue、TypeScript，掌握路由管理、状态管理与组件化开发；覆盖复杂 B/C 端业务、SSR / 预渲染场景；熟悉类型约束与 ESLint 规范。',
        },
        {
            icon: 'message-circle',
            title: '交互体验与性能治理',
            description:
                '熟悉智能体对话前端开发，掌握 SSE 流式输出、断线重连、会话恢复、Markdown 分片渲染、长对话虚拟滚动与 Agent 工具事件渲染；具备复杂页面性能治理经验，覆盖落地页首屏、长对话渲染、资源加载、缓存策略与性能监控。',
        },
        {
            icon: 'layers',
            title: '前端工程化建设',
            description:
                '熟悉 Webpack / Vite，覆盖构建发布优化、组件级发布与一键回滚；了解常见微前端方案及适用场景。',
        },
        {
            icon: 'star',
            title: 'AI 辅助编程（Vibe Coding）',
            description: '熟练使用 Cursor、百度 Comate 辅助前端代码生成、组件重构与问题排查。',
        },
        {
            icon: 'server',
            title: '服务端与部署基础',
            description:
                '具备 Node.js / BFF 接口联调基础，了解流式返回、参数校验、日志排查与 Docker 部署。',
        },
        {
            icon: 'database',
            title: 'AI 全栈项目（个人项目）',
            description:
                '独立上线 React + Spring Boot AI 问答产品，覆盖 Agent 编排、SSE 流式、Redis Stream 续传与 pgvector RAG 检索。',
        },
    ] satisfies SkillCard[],
    techChips: [
        'React / Vue / TypeScript', 'Webpack / Vite', 'SSR / 预渲染', '微前端',
        'SSE 流式', '虚拟滚动', 'Node.js / BFF', 'Spring Boot', 'Redis',
        'PostgreSQL / pgvector', 'Docker', 'Cursor / Comate',
    ],
};
