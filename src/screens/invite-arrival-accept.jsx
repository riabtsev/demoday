import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteArrivalAccept } from './invite-arrival-shared.js';

export const meta = {
  id: 'invite-arrival-accept',
  title: 'Добавить в знакомые',
  clientMode: 'bot-menu',
  notes: 'После онбординга: добавить, отложить или отклонить приглашение.',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteArrivalAccept} />;
}