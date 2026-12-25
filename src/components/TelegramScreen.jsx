import { BubbleIn, BubbleOut, InlineKeyboard } from './telegram-ui.jsx';

/**
 * Standard layout for a mock state: bot/user bubbles + optional inline keyboard.
 */
export function TelegramScreen({ messages = [], keyboardRows = null }) {
  return (
    <>
      <div className="tg-chat">
        {messages.map((m, i) =>
          m.out ? (
            <BubbleOut key={i} time={m.time}>
              {m.text}
            </BubbleOut>
          ) : (
            <BubbleIn key={i} time={m.time}>
              {m.text}
              {m.extra}
            </BubbleIn>
          ),
        )}
      </div>
      {keyboardRows ? <InlineKeyboard rows={keyboardRows} /> : null}
    </>
  );
}