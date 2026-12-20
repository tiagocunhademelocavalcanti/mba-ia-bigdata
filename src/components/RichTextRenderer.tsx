import React from 'react';

interface RichTextRendererProps {
  content: string;
}

function renderInline(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded bg-slate-200/80 dark:bg-navy-800 px-1.5 py-0.5 font-mono text-[12px] text-amber-800 dark:text-amber-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

export const RichTextRenderer: React.FC<RichTextRendererProps> = ({ content }) => {
  const segments = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
      {segments.map((segment, segIdx) => {
        if (segment.startsWith('```') && segment.endsWith('```')) {
          const inner = segment.slice(3, -3).trim();
          const firstNewline = inner.indexOf('\n');
          const hasLang = firstNewline > 0 && firstNewline < 20 && !inner.slice(0, firstNewline).includes(' ');
          const code = hasLang ? inner.slice(firstNewline + 1) : inner;
          return (
            <pre
              key={segIdx}
              className="overflow-x-auto rounded-xl border border-slate-800 bg-[#0b1220] p-4 font-mono text-xs leading-relaxed text-slate-200"
            >
              <code>{code}</code>
            </pre>
          );
        }

        const lines = segment.split('\n');
        const elements: React.ReactNode[] = [];
        let listBuffer: string[] = [];

        const flushList = (keyPrefix: string) => {
          if (listBuffer.length === 0) return;
          elements.push(
            <ul key={`${keyPrefix}-ul`} className="space-y-1.5 pl-1">
              {listBuffer.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  <span>{renderInline(item)}</span>
                </li>
              ))}
            </ul>
          );
          listBuffer = [];
        };

        lines.forEach((rawLine, lineIdx) => {
          const line = rawLine.trim();
          if (!line) {
            flushList(`${segIdx}-${lineIdx}`);
            return;
          }

          if (line.startsWith('### ')) {
            flushList(`${segIdx}-${lineIdx}`);
            elements.push(
              <h4
                key={`${segIdx}-${lineIdx}`}
                className="pt-2 font-editorial text-base font-bold text-slate-900 dark:text-amber-200"
              >
                {renderInline(line.slice(4))}
              </h4>
            );
            return;
          }

          if (line.startsWith('## ') || line.startsWith('# ')) {
            flushList(`${segIdx}-${lineIdx}`);
            const titleText = line.replace(/^#{1,2}\s+/, '');
            elements.push(
              <h3
                key={`${segIdx}-${lineIdx}`}
                className="pt-3 pb-1 font-editorial text-lg font-bold text-slate-900 dark:text-amber-300 border-b border-slate-200/70 dark:border-slate-800"
              >
                {renderInline(titleText)}
              </h3>
            );
            return;
          }

          if (/^[-*•]\s+/.test(line)) {
            listBuffer.push(line.replace(/^[-*•]\s+/, ''));
            return;
          }

          flushList(`${segIdx}-${lineIdx}`);
          elements.push(
            <p key={`${segIdx}-${lineIdx}`}>{renderInline(line)}</p>
          );
        });

        flushList(`${segIdx}-end`);
        return <React.Fragment key={segIdx}>{elements}</React.Fragment>;
      })}
    </div>
  );
};
