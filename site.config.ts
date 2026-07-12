// 站点级配置，供页面与 RSS 生成脚本共用
export interface SiteConfig {
  title: string;
  description: string;
  /** 部署到自定义域名时改这里；RSS 里的链接会用到 */
  url: string;
  author: string;
  lang: string;
}

export const siteConfig: SiteConfig = {
  title: '个人博客',
  description: '一个用 Vite + React + TailwindCSS 搭建的个人博客',
  // 部署到自定义域名时改这里；RSS 里的链接会用到
  url: 'https://example.com',
  author: '博主',
  lang: 'zh-CN',
};

export default siteConfig;
