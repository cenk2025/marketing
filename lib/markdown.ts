// Minimal Markdown -> HTML renderer for AI-generated tool output.
// Input is HTML-escaped first, then a small set of well-defined patterns is applied.
// Supports: headings (#–######), bold, italic, inline code, links, ul, ol, blockquote, hr,
// fenced code blocks, GitHub-style tables, paragraphs.

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function inline(s: string): string {
  let out = s;
  // Code spans first (so other inline rules don't touch their content).
  out = out.replace(/`([^`]+)`/g, (_, code) => `<code>${code}</code>`);
  // Bold (** or __)
  out = out.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/__([^_\n]+)__/g, '<strong>$1</strong>');
  // Italic (* or _) — naive but works for typical AI output
  out = out.replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g, '<em>$1</em>');
  out = out.replace(/(?<!_)_([^_\n]+)_(?!_)/g, '<em>$1</em>');
  // Links [text](url) — only http(s) and mailto
  out = out.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
  );
  return out;
}

interface ParsedTable {
  html: string;
  consumedLines: number;
}

function tryParseTable(lines: string[], idx: number): ParsedTable | null {
  const header = lines[idx];
  const sep = lines[idx + 1];
  if (!header || !sep) return null;
  if (!/^\s*\|.*\|\s*$/.test(header)) return null;
  if (!/^\s*\|?\s*:?-{2,}.*\|/.test(sep)) return null;

  const split = (line: string) =>
    line
      .trim()
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((c) => c.trim());

  const heads = split(header);
  const rows: string[][] = [];
  let i = idx + 2;
  while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
    rows.push(split(lines[i]));
    i++;
  }

  let html = '<table><thead><tr>';
  for (const h of heads) html += `<th>${inline(h)}</th>`;
  html += '</tr></thead><tbody>';
  for (const r of rows) {
    html += '<tr>';
    for (const c of r) html += `<td>${inline(c)}</td>`;
    html += '</tr>';
  }
  html += '</tbody></table>';
  return { html, consumedLines: i - idx };
}

export function renderMarkdown(markdown: string): string {
  // Strip BOM, normalize newlines, then HTML-escape entire input.
  const escaped = escapeHtml(markdown.replace(/\r\n?/g, '\n').trim());
  const lines = escaped.split('\n');
  const out: string[] = [];

  let i = 0;
  let inList: 'ul' | 'ol' | null = null;
  let inBlockquote = false;
  let paragraph: string[] = [];
  let inCode = false;
  let codeBuf: string[] = [];

  const flushPara = () => {
    if (paragraph.length) {
      out.push(`<p>${inline(paragraph.join(' '))}</p>`);
      paragraph = [];
    }
  };
  const closeList = () => {
    if (inList) {
      out.push(`</${inList}>`);
      inList = null;
    }
  };
  const closeBlockquote = () => {
    if (inBlockquote) {
      out.push('</blockquote>');
      inBlockquote = false;
    }
  };

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (/^```/.test(line)) {
      flushPara();
      closeList();
      closeBlockquote();
      if (!inCode) {
        inCode = true;
        codeBuf = [];
      } else {
        out.push(`<pre><code>${codeBuf.join('\n')}</code></pre>`);
        inCode = false;
      }
      i++;
      continue;
    }
    if (inCode) {
      codeBuf.push(line);
      i++;
      continue;
    }

    // Blank line
    if (/^\s*$/.test(line)) {
      flushPara();
      closeList();
      closeBlockquote();
      i++;
      continue;
    }

    // Table
    const table = tryParseTable(lines, i);
    if (table) {
      flushPara();
      closeList();
      closeBlockquote();
      out.push(table.html);
      i += table.consumedLines;
      continue;
    }

    // Heading
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      flushPara();
      closeList();
      closeBlockquote();
      const level = heading[1].length;
      out.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      i++;
      continue;
    }

    // HR
    if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) {
      flushPara();
      closeList();
      closeBlockquote();
      out.push('<hr>');
      i++;
      continue;
    }

    // Blockquote
    if (/^&gt;\s?/.test(line) || /^>\s?/.test(line)) {
      flushPara();
      closeList();
      if (!inBlockquote) {
        out.push('<blockquote>');
        inBlockquote = true;
      }
      const inner = line.replace(/^(?:&gt;|>)\s?/, '');
      out.push(`<p>${inline(inner)}</p>`);
      i++;
      continue;
    }

    // Ordered list
    const ol = /^\s*(\d+)\.\s+(.*)$/.exec(line);
    if (ol) {
      flushPara();
      closeBlockquote();
      if (inList !== 'ol') {
        closeList();
        out.push('<ol>');
        inList = 'ol';
      }
      out.push(`<li>${inline(ol[2])}</li>`);
      i++;
      continue;
    }

    // Unordered list
    const ul = /^\s*[-*+]\s+(.*)$/.exec(line);
    if (ul) {
      flushPara();
      closeBlockquote();
      if (inList !== 'ul') {
        closeList();
        out.push('<ul>');
        inList = 'ul';
      }
      out.push(`<li>${inline(ul[1])}</li>`);
      i++;
      continue;
    }

    // Paragraph line
    closeList();
    closeBlockquote();
    paragraph.push(line);
    i++;
  }

  if (inCode) {
    out.push(`<pre><code>${codeBuf.join('\n')}</code></pre>`);
  }
  flushPara();
  closeList();
  closeBlockquote();

  return out.join('\n');
}
