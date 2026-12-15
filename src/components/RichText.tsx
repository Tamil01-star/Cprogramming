import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
  preserveNewlines?: boolean;
}

/**
 * Safely renders inline markdown (`code`, **bold**, and *italic*) into React elements
 * without dangerouslySetInnerHTML, so C headers like <stdio.h> or expressions
 * like (a < b) are never misinterpreted as HTML tags.
 */
export const RichText: React.FC<RichTextProps> = ({
  text,
  className = '',
  preserveNewlines = false,
}) => {
  if (!text) return null;

  const renderInline = (segment: string, keyPrefix: string) => {
    // Match `code`, **bold**, or tight *italic* (no leading/trailing whitespace inside *)
    const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^\s*](?:[^*]*[^\s*])?\*)/g;
    const parts = segment.split(tokenRegex);

    return parts.map((part, idx) => {
      if (!part) return null;

      if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
        const codeText = part.slice(1, -1);
        return (
          <code
            key={`${keyPrefix}-c-${idx}`}
            className="font-mono text-[0.88em] px-1.5 py-0.5 mx-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-blue-700 dark:text-sky-300 border border-slate-200/80 dark:border-slate-700/80 break-words"
          >
            {codeText}
          </code>
        );
      }

      if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
        const boldText = part.slice(2, -2);
        return (
          <strong
            key={`${keyPrefix}-b-${idx}`}
            className="font-bold text-slate-900 dark:text-white"
          >
            {renderInline(boldText, `${keyPrefix}-bi-${idx}`)}
          </strong>
        );
      }

      if (part.startsWith('*') && part.endsWith('*') && part.length >= 3) {
        const italicText = part.slice(1, -1);
        return (
          <em key={`${keyPrefix}-i-${idx}`} className="italic">
            {renderInline(italicText, `${keyPrefix}-ii-${idx}`)}
          </em>
        );
      }

      return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
    });
  };

  if (!preserveNewlines) {
    return <span className={className}>{renderInline(text, 'rt')}</span>;
  }

  const lines = text.split('\n');
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {renderInline(line, `line-${i}`)}
          {i < lines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </span>
  );
};
