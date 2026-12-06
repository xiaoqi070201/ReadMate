export interface ExtractedArticle {
  title: string;
  paragraphs: string[];
  source: string;
}

/** 站点模板文字：命中开头的整段丢弃 */
const BOILERPLATE =
  /^(advertisement|advert|subscribe|sign up|sign in|log in|register|read more|related|share(?:\s|$)|comments?\b|follow us|newsletter|download|listen|print|cookie|privacy|terms|all rights reserved|copyright|©|published|updated|photo|photograph|image|illustration|caption|getty|reuters|ap photo|by\s|min read|read time|jump to|back to top|skip to|menu|search)/i;

const ENTITIES: Record<string, string> = {
  '&nbsp;': ' ',
  '&amp;': '&',
  '&#39;': "'",
  '&apos;': "'",
  '&quot;': '"',
  '&lt;': '<',
  '&gt;': '>',
  '&mdash;': '—',
  '&ndash;': '–',
  '&hellip;': '…',
};

function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) throw new Error('请输入网址');
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

/** 常见乱码修复：UTF-8 被按 Latin-1 解码后留下的组合 */
const MOJIBAKE: [RegExp, string][] = [
  [/â€™/g, "'"],
  [/â€˜/g, "'"],
  [/â€œ/g, '"'],
  [/â€\u009d/g, '"'],
  [/â€“/g, '–'],
  [/â€”/g, '—'],
  [/â€¦/g, '…'],
  [/Â /g, ' '],
  [/Â/g, ''],
];

/**
 * 字符级清洗：
 * 1) 修正常见乱码
 * 2) 去掉盲文（U+2800–U+28FF）、私用区、emoji、控制字符
 * 3) 逐词过滤：丢弃不含任何字母/数字的孤立符号串，以及单个变音字母（如 ì ä ò）
 */
function stripJunkChars(raw: string): string {
  let text = raw;
  for (const [pattern, replacement] of MOJIBAKE) {
    text = text.replace(pattern, replacement);
  }

  text = text.replace(
    /[\u2800-\u28FF\uE000-\uF8FF\u{1F000}-\u{1FAFF}\u0000-\u0008\u000B\u000C\u000E-\u001F]/gu,
    ' ',
  );

  return text
    .split(/\s+/)
    .filter((token) => {
      if (!token) return false;
      if (/[A-Za-z0-9]/.test(token)) return true; // 正常的英文词（可能夹带符号）
      if (/[\u4E00-\u9FFF\u3400-\u4DBF]/.test(token)) return true; // 中文保留
      // 多字母的外文词（café、naïve）保留；单个变音字母、纯符号串丢弃
      return /\p{L}{2,}/u.test(token);
    })
    .join(' ');
}

/** 去掉 Markdown / 网页残留的噪音，只留下可读的正文句子 */
function cleanLine(raw: string): string {
  let text = stripJunkChars(raw);
  for (const [entity, char] of Object.entries(ENTITIES)) {
    text = text.split(entity).join(char);
  }
  return (
    text
      // 图片与链接语法：保留链接文字，丢掉地址
      .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]{1,120})\]\([^)]*\)/g, '$1')
      // 裸网址（这是用户反馈里最刺眼的一类）
      .replace(/\bhttps?:\/\/\S+/gi, ' ')
      .replace(/\bwww\.\S+/gi, ' ')
      // 引用标记、脚注序号
      .replace(/\[\s*\d{1,3}\s*\]/g, ' ')
      .replace(/\[\s*(?:citation needed|edit|note \d+)\s*\]/gi, ' ')
      // 零宽字符与常见装饰符号
      .replace(/[\u200B-\u200D\uFEFF]/g, '')
      .replace(/[•·▪▸►●○■□◆◇◆©®™§¶†‡]/g, ' ')
      // Markdown 记号
      .replace(/^#{1,6}\s*/gm, '')
      .replace(/^\s*[-*+]\s+/gm, '')
      .replace(/[`*_~>|]/g, ' ')
      // 行首行尾的零散标点
      .replace(/\s+/g, ' ')
      .replace(/^[\s,;:—–\-.·]+/, '')
      .trim()
  );
}

/** 一段文字是否值得保留 */
function isGoodParagraph(text: string): boolean {
  if (text.length < 60) return false;
  if (!/[A-Za-z]/.test(text)) return false;
  const letters = (text.match(/[A-Za-z]/g) ?? []).length;
  // 字母占比太低，说明是符号、数字、导航串
  if (letters / text.length < 0.55) return false;
  // 模板文字
  if (BOILERPLATE.test(text)) return false;
  // 关键词堆叠（导航条常见：Word1 Word2 Word3）
  const words = text.split(' ');
  if (words.length >= 6 && words.filter((word) => word.length <= 3).length / words.length > 0.7) return false;
  return true;
}

function finish(title: string, rawParagraphs: string[], url: string): ExtractedArticle {
  const seen = new Set<string>();
  const paragraphs: string[] = [];
  for (const raw of rawParagraphs) {
    const text = cleanLine(raw);
    if (!isGoodParagraph(text)) continue;
    const key = text.slice(0, 80).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    paragraphs.push(text);
    if (paragraphs.length >= 60) break;
  }
  if (paragraphs.length === 0) throw new Error('清洗后没有可用的正文段落');
  return { title: cleanLine(title) || '来自网页的文章', paragraphs, source: url };
}

function splitMarkdownBody(raw: string): { title: string; body: string } {
  const titleMatch = raw.match(/^Title:\s*(.+)$/m);
  const marker = raw.indexOf('Markdown Content:');
  return {
    title: titleMatch ? titleMatch[1].trim() : '',
    body: marker >= 0 ? raw.slice(marker + 'Markdown Content:'.length) : raw,
  };
}

function markdownToBlocks(body: string): string[] {
  return body
    .split(/\n{2,}/)
    .flatMap((block) => {
      const lines = block.split('\n').map((line) => line.trim()).filter(Boolean);
      // 以列表符开头的块按行拆，其余整块保留
      return lines.length > 1 && lines.every((line) => /^[-*+]\s/.test(line)) ? lines : [block];
    });
}

/** 方案 A：r.jina.ai 把网页转成干净的 Markdown */
async function viaJina(url: string): Promise<ExtractedArticle> {
  const response = await fetch(`https://r.jina.ai/${url}`, { headers: { Accept: 'text/plain' } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const raw = await response.text();
  if (!raw || raw.length < 200) throw new Error('返回内容过短');
  const { title, body } = splitMarkdownBody(raw);
  return finish(title, markdownToBlocks(body), url);
}

/** 方案 B：公共 CORS 代理取原始 HTML，再用 DOMParser 抽正文段落 */
async function viaAllOrigins(url: string): Promise<ExtractedArticle> {
  const response = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const html = await response.text();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc
    .querySelectorAll(
      'script,style,nav,header,footer,aside,noscript,form,figure,figcaption,time,' +
        '[class*="caption"],[class*="share"],[class*="promo"],[class*="newsletter"],[class*="cookie"],[role="navigation"]',
    )
    .forEach((node) => node.remove());

  const title =
    doc.querySelector('h1')?.textContent?.trim() || doc.querySelector('title')?.textContent?.trim() || '';
  const blocks = Array.from(doc.querySelectorAll('article p, main p, [role="main"] p, p')).map(
    (node) => node.textContent ?? '',
  );
  return finish(title, blocks, url);
}

/**
 * 从网址提取文章正文。依次尝试两种公开服务；都失败时把原因抛给界面，
 * 由用户改用「粘贴正文」的方式导入（原来的方式始终保留）。
 */
export async function extractArticleFromUrl(input: string): Promise<ExtractedArticle> {
  const url = normalizeUrl(input);
  const errors: string[] = [];
  for (const attempt of [viaJina, viaAllOrigins]) {
    try {
      return await attempt(url);
    } catch (error) {
      errors.push(error instanceof Error ? error.message : '未知错误');
    }
  }
  throw new Error(`两种提取方式都失败了（${errors.join('；')}）。可以改用下面的正文输入框直接粘贴。`);
}
