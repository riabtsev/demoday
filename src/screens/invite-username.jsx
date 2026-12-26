import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteUsername } from './invite-shared.js';

export const meta = {
  id: 'invite-username',
  title: 'Пригласить по @username',
  clientMode: 'bot-menu',
  notes: 'Альтернатива ссылке: username в чат с ботом.',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteUsername} />;
}