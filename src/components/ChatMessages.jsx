import { useLayoutEffect, useRef } from 'react';

/** Лента чата: новые сообщения внизу, при длинной истории — скролл к последнему (как после гифки). */
export function ChatMessages({ scrollKey, children }) {
  const viewportRef = useRef(null);

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [scrollKey, children]);

  return (
    <div className="tg-messages" ref={viewportRef}>
      <div className="tg-messages-inner">{children}</div>
    </div>
  );
}