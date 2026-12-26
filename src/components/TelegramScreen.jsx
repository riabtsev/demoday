import { BubbleAnimation, BubbleIn, BubbleOut, InlineKeyboard } from './telegram-ui.jsx';

export function TelegramScreen({ messages = [], keyboardRows = null }) {
  const lastBotIndex = messages.reduce((idx, m, i) => (!m.out ? i : idx), -1);

  return (
    <>
      {messages.map((m, i) => {
        const attachKb = keyboardRows && i === lastBotIndex;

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
              footer={attachKb ? <InlineKeyboard rows={keyboardRows} /> : null}
            >
              <span className="tg-copyable">{m.text}</span>
            </BubbleIn>
          );
        }

        return (
          <BubbleIn
            key={i}
            time={m.time}
            footer={attachKb ? <InlineKeyboard rows={keyboardRows} /> : null}
          >
            {m.text}
            {m.extra}
          </BubbleIn>
        );
      })}
    </>
  );
}