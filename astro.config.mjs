// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  /**
   * 站点域名：全站唯一需要改域名的地方。
   * canonical / og:url / JSON-LD / robots.txt / sitemap 均由此派生，
   * 部署后只需替换这一行。
   */
  site: 'https://cuihao.codesapp.net',
  trailingSlash: 'never',
  integrations: [sitemap()],
  build: {
    format: 'file',
  },
});
