import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteAccepted } from './invite-shared.js';

export const meta = {
  id: 'invite-accepted',
  title: 'Приглашение принято',
  clientMode: 'bot-menu',
  notes: 'После принятия инвайта: @username в сети.',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteAccepted} />;
}