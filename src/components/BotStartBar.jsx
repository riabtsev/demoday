/** Нижняя системная кнопка Telegram при первом входе в бота */
export function BotStartBar({ label = 'ЗАПУСТИТЬ' }) {
  return (
    <div className="tg-start-bar">
      <button type="button" className="tg-start-btn">
        {label}
      </button>
    </div>
  );
}

/** Пустой чат до нажатия Start */
export function BotEntryEmpty() {
  return (
    <div className="tg-chat tg-chat-empty">
      <p className="empty-hint">
        Нажмите <strong>Запустить</strong>, чтобы начать общение с ботом.
      </p>
    </div>
  );
}