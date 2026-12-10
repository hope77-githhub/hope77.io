import React from 'react';

/**
 * Inline markdown: **bold** and `code` only. Everything else is plain text,
 * so content can never inject markup.
 */
export function renderInline(text) {
  if (!text) return null;
  const tokens = [];
  const regex = /(\*\*.*?\*\*|`.*?`)/g;
  let lastIdx = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      tokens.push(text.slice(lastIdx, match.index));
    }
    const token = match[0];
    if (token.startsWith('**')) {
      tokens.push(
        <strong key={match.index} className="md-strong">
          {token.slice(2, -2)}
        </strong>
      );
    } else {
      tokens.push(
        <code key={match.index} className="md-code">
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIdx = regex.lastIndex;
  }

  if (lastIdx < text.length) {
    tokens.push(text.slice(lastIdx));
  }

  return tokens.length > 0 ? tokens : text;
}

// "문제: …" / "Fix: …" at the start of a list item becomes a small label, so a
// problem → fix → result trio scans as three rows.
const LABEL_RE = /^(문제|원인|해결|결과|효과|Problem|Cause|Fix|Solution|Result|Effect)\s*:\s+/;
const LABEL_TONE = {
  문제: 'problem', 원인: 'problem', Problem: 'problem', Cause: 'problem',
  해결: 'fix', Fix: 'fix', Solution: 'fix',
  결과: 'result', 효과: 'result', Result: 'result', Effect: 'result'
};

function ListItemText({ text }) {
  const m = text.match(LABEL_RE);
  if (!m) return renderInline(text);
  return (
    <>
      <span className={`md-tag md-tag--${LABEL_TONE[m[1]]}`}>{m[1]}</span>
      {renderInline(text.slice(m[0].length))}
    </>
  );
}

const LIST_RE = /^(\s*)([-•*]|\d+\.)\s+(.*)$/;

/**
 * Splits content into blocks: h3 / h4 / quote / paragraph / list.
 * Lists nest one level: an item indented by two or more spaces belongs to
 * the item above it.
 */
function parseBlocks(content) {
  const blocks = [];
  let list = null;

  const flush = () => {
    if (list) blocks.push({ kind: 'list', list });
    list = null;
  };

  content.split('\n').forEach((raw) => {
    const line = raw.replace(/\s+$/, '');
    if (!line.trim()) {
      flush();
      return;
    }

    const m = line.match(LIST_RE);
    if (m) {
      const type = /\d/.test(m[2]) ? 'ol' : 'ul';
      const nested = m[1].length >= 2 && list && list.items.length > 0;
      if (nested) {
        const parent = list.items[list.items.length - 1];
        if (!parent.children) parent.children = { type, items: [] };
        parent.children.items.push({ text: m[3] });
      } else {
        if (!list || list.type !== type) {
          flush();
          list = { type, items: [] };
        }
        list.items.push({ text: m[3] });
      }
      return;
    }

    flush();
    const text = line.trim();
    if (text.startsWith('#### ')) blocks.push({ kind: 'h4', text: text.slice(5) });
    else if (text.startsWith('### ')) blocks.push({ kind: 'h3', text: text.slice(4) });
    else if (text.startsWith('> ')) blocks.push({ kind: 'quote', text: text.slice(2) });
    else blocks.push({ kind: 'p', text });
  });

  flush();
  return blocks;
}

function List({ list }) {
  const Tag = list.type === 'ol' ? 'ol' : 'ul';
  return (
    <Tag className={`md-list md-list--${list.type}`}>
      {list.items.map((item, idx) => (
        <li key={idx} className={LABEL_RE.test(item.text) ? 'has-tag' : undefined}>
          <ListItemText text={item.text} />
          {item.children && <List list={item.children} />}
        </li>
      ))}
    </Tag>
  );
}

/** Renders case-study markdown (### / #### / > / - / 1. / paragraphs). */
export function MarkdownContent({ content }) {
  if (!content) return null;

  return (
    <div className="md">
      {parseBlocks(content).map((block, idx) => {
        switch (block.kind) {
          case 'h3':
            return <h4 key={idx} className="md-h3">{renderInline(block.text)}</h4>;
          case 'h4':
            return <h5 key={idx} className="md-h4">{renderInline(block.text)}</h5>;
          case 'quote':
            return <p key={idx} className="md-note">{renderInline(block.text)}</p>;
          case 'list':
            return <List key={idx} list={block.list} />;
          default:
            return <p key={idx} className="md-p">{renderInline(block.text)}</p>;
        }
      })}
    </div>
  );
}

export default MarkdownContent;
