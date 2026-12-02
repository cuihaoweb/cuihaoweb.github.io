/**
 * 个人项目：线上可访问的独立产品。
 * 页面展示格式与 projects.ts 一致；另有 homepage（顶部 Ajax 按钮）、featured（Hero 数据卡）、
 * online（线上地址）三个字段供首页展示使用。
 */

export interface PersonalProject {
    name: string;
    date: string;
    tag: string;
    homepage: string;
    url: string;
    intro: string;
    details: { title: string; description: string }[];
    /** Hero 关键数据（个人项目优先展示） */
    featured?: { label: string; value: string; note: string };
    /** Hero 行动按钮（「在线体验」） */
    online?: { label: string; href: string };
}

export const personalProjects = {
    eyebrow: '个人项目',
    title: '独立开发的产品',
    desc: '不止于业务交付：主业前端，后端是独立跑通 AI 应用全链路的学习项目——从 0 到 1 设计、开发并上线的 AI 问答产品，线上可体验。',
    items: [
        {
            name: '智能助手 · AI 知识库问答',
            date: '个人项目 · 持续迭代',
            tag: 'AI 应用 · RAG · 全栈',
            homepage: 'https://ai.codesapp.net',
            url: 'https://ai.codesapp.net/bot',
            intro:
                '独立设计并上线的 AI 问答产品：前端 React 负责流式对话与知识库管理；后端选 Java / Spring Boot 而非 Node.js，是为系统学习企业级多模块架构，用 LangChain4j 实现 Agent 编排与检索增强；回答附来源、检索不到不编造，支持相对时间理解与按需联网检索，覆盖「查制度 / 查时效 / 整理文档」等日常场景。',
            details: [
                {
                    title: '全栈独立开发',
                    description:
                        '前端基于 <strong>React + Vite</strong> 构建单页应用，包含对话、知识库管理、个人中心三大模块；后端 <strong>Spring Boot</strong> 多模块（web / service / dao / pojo / common 单向依赖），MyBatis-Plus 访问 PostgreSQL，账号体系为 JWT Token 鉴权，前端统一封装请求层处理登录态加载、失效与路由级登录拦截。',
                },
                {
                    title: 'Agent 编排与提交生成解耦',
                    description:
                        '后端基于 <strong>LangChain4j</strong> 实现 ReAct 循环：调模型 → 有工具调用就执行 → 继续调模型，并用工具注册表统一管理检索、时间、MCP 外部工具。提交与生成拆开——HTTP 只把消息落库，后台 Worker 异步生成（并发 8、定时回库补投、进程重启回收遗留任务），关闭页面只退订不断生成。',
                },
                {
                    title: '流式对话体验',
                    description:
                        '消息生成采用 <strong>SSE 流式输出</strong>，经 <strong>Redis Stream</strong> 编号保证断线重连后按序续传、不丢不重；上游大块推送由前端平滑放出（按积压量自适应速率并封顶），回答逐段上屏并展示「思考过程」中间态；支持会话创建、切换与历史消息分页上翻，切换会话时保留滚动位置，快捷键 Enter 发送 / Shift + Enter 换行。',
                },
                {
                    title: 'RAG 检索增强问答',
                    description:
                        '向量检索（pgvector）之后做三层结果整形：<strong>相似度下限</strong>过滤掉硬凑的无关片段、<strong>单篇限流</strong>避免同一文档相邻块占满结果位、<strong>邻块扩展</strong>补上命中块前后各一块防止答案被切块边界切断。回答基于检索内容生成并<strong>注明来源</strong>，检索不到时如实告知；对「今天 / 本周 / 最近」等相对时间先确认当前日期，时效性问题可联网搜索或抓取网页（有次数上限）。',
                },
                {
                    title: '账号与工程化',
                    description:
                        '登录 / 注册 / 退出 / 当前用户接口完整，登录态持久化在本地存储；路由按登录状态拦截知识库管理与个人中心，未登录也可访客模式直接对话。站点部署在 Cloudflare 上，自带 RUM 监控。',
                },
            ],
            featured: { label: 'AI 问答产品', value: '上线', note: '独立全栈 · RAG' },
            online: { label: '在线体验', href: 'https://ai.codesapp.net/bot' },
        },
    ] satisfies PersonalProject[],
};
