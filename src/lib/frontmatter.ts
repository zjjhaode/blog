// 轻量 frontmatter 解析器：仅支持本博客用到的 YAML 子集
// （简单标量、内联数组 [a, b]、块数组 - a / - b、折叠标量 >、字面量 |）
// 避免 gray-matter 把 eval 打进浏览器端 bundle。

/** 解析结果：data 为 frontmatter 键值对，content 为正文 */
export interface ParsedFrontmatter {
  data: Record<string, unknown>;
  content: string;
}

/**
 * 从 markdown 原文中分离并解析 frontmatter
 * @param raw markdown 原文
 */
export function parseFrontmatter(raw: string): ParsedFrontmatter {
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!fmMatch) return { data: {}, content: raw };
  return { data: parseYamlSubset(fmMatch[1]), content: fmMatch[2] };
}

function stripQuotes(s: string): string {
  if (
    (s.startsWith('"') && s.endsWith('"')) ||
    (s.startsWith("'") && s.endsWith("'"))
  ) {
    return s.slice(1, -1);
  }
  return s;
}

function parseYamlSubset(yaml: string): Record<string, unknown> {
  const data: Record<string, unknown> = {};
  const lines = yaml.split(/\r?\n/);
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) {
      i++;
      continue;
    }
    const m = line.match(/^(\S[\S ]*?)\s*:\s*(.*)$/);
    if (!m) {
      i++;
      continue;
    }
    const key = m[1];
    const value = m[2].trim();

    if (value === '') {
      // 块数组：后续缩进的 - 项
      const block: string[] = [];
      let j = i + 1;
      while (j < lines.length && /^\s+-\s+/.test(lines[j])) {
        block.push(stripQuotes(lines[j].replace(/^\s+-\s+/, '').trim()));
        j++;
      }
      if (block.length > 0) {
        data[key] = block;
        i = j;
      } else {
        data[key] = '';
        i++;
      }
    } else if (value === '>' || value === '|') {
      // 折叠标量(空格连接) / 字面量标量(换行连接)
      const fold = value === '>';
      const parts: string[] = [];
      let j = i + 1;
      while (
        j < lines.length &&
        /^\s+/.test(lines[j]) &&
        !/^\s*-\s+/.test(lines[j])
      ) {
        parts.push(lines[j].trim());
        j++;
      }
      data[key] = fold ? parts.join(' ').trim() : parts.join('\n').trim();
      i = j;
    } else if (value.startsWith('[') && value.endsWith(']')) {
      // 内联数组
      const inner = value.slice(1, -1);
      data[key] = inner
        .split(',')
        .map((s) => stripQuotes(s.trim()))
        .filter((s) => s !== '');
      i++;
    } else {
      data[key] = stripQuotes(value);
      i++;
    }
  }
  return data;
}
