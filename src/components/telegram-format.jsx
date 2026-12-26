/**
 * Визуализация parse_mode=HTML Bot API в моке.
 * @see https://core.telegram.org/bots/api#html-style
 */

export function TgBlockquote({ children, expandable = false }) {
  return (
    <blockquote
      className={`tg-blockquote${expandable ? ' tg-blockquote--expandable' : ''}`}
    >
      {children}
    </blockquote>
  );
}

/** &lt;tg-time unix="…"&gt; — дата обновления карточки */
export function TgTime({ children }) {
  return <span className="tg-time">{children}</span>;
}

export function TgInlineCode({ children }) {
  return <code className="tg-inline-code">{children}</code>;
}

export function TgSpoiler({ children }) {
  return <span className="tg-spoiler">{children}</span>;
}

export const MOCK_UPDATED_NOV_2026 = 1793232000;