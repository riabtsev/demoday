import { useId } from 'react';

/** Аватар бота в шапке чата */
export function BotAvatar() {
  const gradId = useId();

  return (
    <div className="tg-nav-avatar" aria-hidden>
      <svg className="tg-bot-avatar-svg" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={gradId} x1="8" y1="4" x2="34" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#64748b" />
            <stop offset="1" stopColor="#334155" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="20" fill={`url(#${gradId})`} />
        <circle cx="14" cy="17" r="2.2" fill="#fff" fillOpacity="0.9" />
        <circle cx="26" cy="14" r="2" fill="#fff" fillOpacity="0.75" />
        <circle cx="28" cy="26" r="2.2" fill="#fff" fillOpacity="0.85" />
        <path
          d="M12 24c3-4 8-4 11-1.5M18 28c2.5-2 6-2 8.5 0"
          stroke="#fff"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="22" cy="22" r="6.5" stroke="#fff" strokeWidth="2" />
        <path d="M26.5 26.5L30 30" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}