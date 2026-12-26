import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteWaiting } from './invite-shared.js';

export const meta = {
  id: 'invite-waiting',
  title: 'Ждём принятия',
  clientMode: 'bot-menu',
  notes: 'После ссылки — ожидание, пока знакомый не примет приглашение.',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteWaiting} />;
}