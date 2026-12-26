import { BubbleAnimation, BubbleIn, BubbleOut, InlineKeyboard } from './telegram-ui.jsx';

/** Убрать маркеры tap и подсветить нажатую кнопку на предыдущем сообщении бота */
export function resolveStoryMessages(messages) {
  const resolved = [];

  for (const raw of messages) {
    if (raw.tap) {
      for (let j = resolved.length - 1; j >= 0; j -= 1) {
        const prev = resolved[j];
        if (!prev.out && prev.keyboardRows) {
          resolved[j] = { ...prev, pressedButton: raw.tap };
          break;
        }
      }
      continue;
    }
    resolved.push(raw);
  }

  return resolved;
}

export function TelegramScreen({ messages = [], keyboardRows = null }) {
  const resolved = resolveStoryMessages(messages);
  const lastBotIndex = resolved.reduce((idx, m, i) => (!m.out ? i : idx), -1);

  return (
    <>
      {resolved.map((m, i) => {
        const footerKb = m.keyboardRows ?? (keyboardRows && i === lastBotIndex ? keyboardRows : null);

        if (m.out) {
          return (
            <BubbleOut key={i} time={m.time}>
              {m.text}
            </BubbleOut>
          );
        }

        if (m.animation) {
          const variant = m.animation === true ? 'how' : m.animation;
          return <BubbleAnimation key={i} time={m.time} variant={variant} />;
        }

        if (m.copyable) {
          return (
            <BubbleIn
              key={i}
              time={m.time}
              footer={
                footerKb ? (
                  <InlineKeyboard rows={footerKb} pressed={m.pressedButton} stale={m.keyboardStale} />
                ) : null
              }
            >
              <span className="tg-copyable">{m.text}</span>
            </BubbleIn>
          );
        }

        return (
          <BubbleIn
            key={i}
            time={m.time}
            footer={
              footerKb ? (
                <InlineKeyboard rows={footerKb} pressed={m.pressedButton} stale={m.keyboardStale} />
              ) : null
            }
          >
            {m.text}
            {m.extra}
          </BubbleIn>
        );
      })}
    </>
  );
}