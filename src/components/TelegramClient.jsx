import { BotAvatar } from './BotAvatar.jsx';
import { ChatMessages } from './ChatMessages.jsx';
import { BOT_MENU_COMMANDS } from '../screens/onboarding-shared.js';

/**
 * Оболочка клиента Telegram — то, что видит пользователь.
 */
export function TelegramClient({ mode = 'chat', scrollKey = 'chat', children }) {
  const preStart = mode === 'pre-start';
  const botMenu = mode === 'bot-menu' || mode === 'bot-menu-open';
  const menuOpen = mode === 'bot-menu-open';

  return (
    <div className="tg-device">
      <div className="tg-status">
        <span className="tg-status-time">01:15</span>
        <span className="tg-status-pill">TELEGRAM</span>
        <span className="tg-status-icons" aria-hidden>
          <span className="tg-signal" />
          <span>5G</span>
          <span className="tg-battery">47</span>
        </span>
      </div>

      <header className="tg-nav">
        <button type="button" className="tg-nav-back" aria-label="Назад">
          ‹
        </button>
        <div className="tg-nav-title">
          <strong>64:04–search</strong>
          <span>бот</span>
        </div>
        <BotAvatar />
      </header>

      <div className="tg-body">
        <div className="tg-wallpaper">
          <ChatMessages scrollKey={scrollKey}>{children}</ChatMessages>
        </div>
      </div>

      {preStart ? (
        <footer className="tg-footer tg-footer-start">
          <button type="button" className="tg-start-cta">
            ЗАПУСТИТЬ
          </button>
        </footer>
      ) : botMenu ? (
        <div className={`tg-footer tg-footer-bot-menu${menuOpen ? ' tg-footer-bot-menu--open' : ''}`}>
          {menuOpen ? (
            <div className="tg-bot-menu-sheet" role="presentation">
              {BOT_MENU_COMMANDS.map((cmd) => (
                <button type="button" key={cmd.command} className="tg-bot-menu-item">
                  <span className="tg-bot-menu-item-title">{cmd.title}</span>
                  <span className="tg-bot-menu-item-cmd">{cmd.command}</span>
                </button>
              ))}
            </div>
          ) : null}
          <div className="tg-footer-composer tg-footer-composer--bot-menu">
            <button type="button" className="tg-menu-toggle" aria-label="Меню">
              {menuOpen ? (
                <span className="tg-menu-toggle-icon" aria-hidden>
                  ×
                </span>
              ) : (
                <span className="tg-menu-toggle-bars" aria-hidden>
                  <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
                    <path
                      d="M1 1.5h16M1 7h16M1 12.5h16"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              )}
              Меню
            </button>
            <button type="button" className="tg-round-btn" aria-label="Вложение">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M8 12.5v-2.2c0-2.4 1.9-4.3 4.3-4.3 2.2 0 4 1.7 4.3 3.9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M8 12.5c0 2.4 1.9 4.3 4.3 4.3 2.2 0 4-1.7 4.3-3.9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <div className="tg-input-wrap tg-input-wrap--menu">
              <span className="tg-input-placeholder">Сообщение</span>
              <span className="tg-input-sticker" aria-hidden>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 9.5c0-1.4 1.1-2.5 2.5-2.5h4.2l1.8-1.8H10A4.3 4.3 0 0 0 5.7 9.5v4.2c0 2.4 1.9 4.3 4.3 4.3H14l-1.8-1.8H10c-1.4 0-2.5-1.1-2.5-2.5v-4.2Z"
                    stroke="#94a3b8"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
            <button type="button" className="tg-round-btn" aria-label="Голосовое сообщение">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                <rect x="9" y="4" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.6" />
                <path d="M6 11.5a6 6 0 0 0 12 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M12 17.5v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      ) : (
        <div className="tg-footer tg-footer-composer">
          <div className="tg-input-wrap">
            <span className="tg-attach" aria-hidden>
              📎
            </span>
            <span className="tg-input-placeholder">Сообщение</span>
          </div>
          <button type="button" className="tg-send" aria-label="Отправить">
            <svg className="tg-send-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden>
              <path
                fill="currentColor"
                d="M12 5.25 18.25 11.4 17.15 12.5 12.75 8.1V18h-1.5V8.1L7.85 12.5 6.75 11.4 12 5.25z"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}