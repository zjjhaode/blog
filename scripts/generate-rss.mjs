// 生成 RSS 2.0 feed：node scripts/generate-rss.mjs
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { siteConfig } from '../site.config.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const POSTS_DIR = join(__dirname, '..', 'content', 'posts');
const OUT_DIR = join(__dirname, '..', 'public');

function escapeXml(unsafe) {
  return String(unsafe ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toIso(dateStr) {
  const iso = dateStr.includes('T') ? dateStr : `${dateStr}T00:00:00`;
  return new Date(iso).toUTCString();
}

async function loadPosts() {
  const files = (await readdir(POSTS_DIR)).filter((f) => f.endsWith('.md'));
  const list = await Promise.all(
    files.map(async (f) => {
      const raw = await readFile(join(POSTS_DIR, f), 'utf8');
      const { data, content } = matter(raw);
      const slug = f.replace(/\.md$/, '');
      const summary =
        typeof data.summary === 'string' && data.summary.trim()
          ? data.summary.trim()
          : content.replace(/[#>*`_\-\n]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);
      return {
        slug,
        title: data.title || slug,
        date: data.date ? toIso(String(data.date)) : new Date().toUTCString(),
        rawTs: data.date ? new Date(String(data.date).includes('T') ? data.date : `${data.date}T00:00:00`).getTime() : 0,
        summary,
        category: data.category || '未分类',
      };
    })
  );
  return list.sort((a, b) => b.rawTs - a.rawTs);
}

function buildXml(posts) {
  const items = posts
    .map(
      (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${siteConfig.url}/post/${p.slug}</link>
      <guid isPermaLink="false">${siteConfig.url}/post/${p.slug}</guid>
      <category>${escapeXml(p.category)}</category>
      <description>${escapeXml(p.summary)}</description>
      <pubDate>${p.date}</pubDate>
    </item>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(siteConfig.title)}</title>
    <link>${siteConfig.url}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>${siteConfig.lang}</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>

${items}
  </channel>
</rss>
`;
}

async function main() {
  const posts = await loadPosts();
  await mkdir(OUT_DIR, { recursive: true });
  const xml = buildXml(posts);
  await writeFile(join(OUT_DIR, 'rss.xml'), xml, 'utf8');
  console.log(`✅ RSS 已生成：public/rss.xml（${posts.length} 篇文章）`);
}

main().catch((err) => {
  console.error('生成 RSS 失败：', err);
  process.exit(1);
});
