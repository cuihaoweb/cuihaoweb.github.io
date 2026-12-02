/**
 * robots.txt：构建期生成，sitemap 地址跟随 astro.config.mjs 的 site，换域名无需改这里。
 * Astro 构建完成后自动产出 sitemap-index.xml（@astrojs/sitemap）。
 */
import type { APIRoute } from 'astro';
import { site } from '../data/site';

export const GET: APIRoute = ({ site: astroSite }) => {
    const siteUrl = astroSite ?? new URL('https://cuihao.example.com');
    const body = [
        `# ${site.name}个人主页`,
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${new URL('/sitemap-index.xml', siteUrl).href}`,
        '',
    ].join('\n');

    return new Response(body, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
};
