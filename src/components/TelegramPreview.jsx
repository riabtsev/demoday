import { TelegramClient } from './TelegramClient.jsx';

export function TelegramPreview({ mode = 'chat', scrollKey = 'chat', children }) {
  return (
    <TelegramClient mode={mode} scrollKey={scrollKey}>
      {children}
    </TelegramClient>
  );
}