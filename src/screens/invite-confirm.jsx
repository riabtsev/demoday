import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteResponded } from './invite-shared.js';

export const meta = {
  id: 'invite-confirm',
  title: 'Подтвердить знакомство',
  clientMode: 'bot-menu',
  notes: 'Отклик по ссылке → автор подтверждает, что это нужный человек.',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteResponded} />;
}