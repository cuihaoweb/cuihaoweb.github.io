/**
 * 简历 PDF 区块配置。
 * PDF 本体放在 public/assets/resume/ 下，替换文件时保持文件名不变即可，无需改代码；
 * 但替换内容后要把 v 参数更新一下（任意字符串），否则 CDN 3 小时内可能继续发旧缓存。
 */

export const resume = {
    eyebrow: '简历',
    title: '在线预览与下载',
    desc: '完整简历 PDF，包含能力概览、工作经历与项目经历的全部细节。',
    pdfUrl: '/assets/resume/cuihao-senior-frontend-resume.pdf?v=20261202',
    /** 下载属性：保存到本地的文件名 */
    downloadName: '崔浩-高级前端工程师-简历.pdf',
    /** 首页缩略图（懒加载封面 / 移动端降级共用）；webp 优先，png 兜底 */
    previewImage: '/assets/resume/resume-preview.png',
    previewImageWebp: '/assets/resume/resume-preview.webp',
    pages: 2,
};
