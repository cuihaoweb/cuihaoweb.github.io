/**
 * 能力概览：技能卡片 + 技术栈标签。
 * 图标名对应 src/components/Icon.astro 里的注册表。
 */

export interface SkillCard {
    icon: 'code' | 'zap' | 'layers' | 'message-circle' | 'star' | 'server' | 'database';
    title: string;
    description: string;
}

export const skills = {
    eyebrow: '能力概览',
    title: '我擅长什么',
    desc: '从业务开发、性能优化到工程化建设与 AI 应用前端，覆盖前端研发全链路。',
    cards: [
        {
            icon: 'code',
            title: '前端开发',
            description:
                '熟悉 React、Vue、TypeScript 技术栈，掌握路由管理、状态管理与组件化开发；具备复杂 B/C 端业务开发及 SSR / 预渲染经验；注重类型约束与 ESLint 代码规范实践。',
        },
        {
            icon: 'zap',
            title: '性能优化',
            description:
                '具备首屏性能、长对话渲染、资源加载与缓存策略优化经验；熟悉性能监控、问题定位和数据驱动优化方法。',
        },
        {
            icon: 'layers',
            title: '工程化建设',
            description:
                '具备 Webpack / Vite 构建工具使用经验，覆盖构建发布流程优化、组件级发布与版本回滚；具备微前端实践经验，了解常见微前端方案及适用场景。',
        },
        {
            icon: 'message-circle',
            title: 'AI 应用前端',
            description:
                '具备复杂智能体对话场景的前端开发经验，熟悉 SSE 流式对话与断线重连，具备 Markdown 渲染、会话管理和长对话虚拟滚动经验；能按序渲染工具调用事件并展示思考过程。',
        },
        {
            icon: 'server',
            title: 'Agent 对话与检索体验',
            description:
                '具备 ReAct 工具调用的前端联动经验：按执行顺序渲染工具调用与结果、展示思考过程，工具轮数用尽时收尾为完整回答而非停在半截日志；熟悉流式事件的断线续传与重连恢复；了解检索结果的整形规则（相似度下限、单篇限流、邻块扩展）如何影响回答质量与来源标注。',
        },
        {
            icon: 'star',
            title: 'AI 辅助编程（Vibe Coding）',
            description: '熟练使用 Cursor、百度 Comate IDE 进行前端代码生成、代码重构与问题排查。',
        },
        {
            icon: 'server',
            title: 'Node.js / BFF',
            description: '具备 Node.js 接口开发与联调经验，了解 BFF 接口设计、流式返回、参数校验和日志排查。',
        },
        {
            icon: 'database',
            title: '数据与部署',
            description:
                '了解 Redis 缓存应用、PostgreSQL / pgvector 基础检索流程；具备 Dockerfile / docker-compose 基础部署经验。',
        },
        {
            icon: 'server',
            title: 'AI 应用后端（个人项目）',
            description:
                '独立实现 Spring Boot 多模块服务（web / service / dao / pojo / common 单向依赖），用 LangChain4j 编排 ReAct 工具调用，接入 MCP 外部工具；以 Redis Stream 做流式事件编号与断线续传，后台 Worker 异步生成并与 HTTP 提交解耦；在 pgvector 向量检索上做相似度下限、单篇限流与邻块扩展的结果整形。',
        },
    ] satisfies SkillCard[],
    techChips: [
        'React', 'Vue', 'TypeScript', 'Webpack', 'Vite',
        'SSR / 预渲染', '微前端', 'SSE', '虚拟滚动', 'Node.js',
        'BFF', 'Redis', 'LangChain4j', 'MCP', 'Spring Boot', 'Redis Stream',
        'PostgreSQL / pgvector', 'Docker', 'Cursor / Comate',
    ],
};
