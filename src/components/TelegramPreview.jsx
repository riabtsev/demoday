export function TelegramPreview({ children }) {
  return (
    <div className="phone">
      <div className="phone-notch">9:41</div>
      <header className="tg-header">
        <div className="tg-avatar" aria-hidden>
          64
        </div>
        <div className="tg-header-text">
          <h1>prototype_64:04</h1>
          <p>бот</p>
        </div>
      </header>
      {children}
    </div>
  );
}