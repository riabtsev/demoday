import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteArrivalAccept } from './invite-arrival-shared.js';

export const meta = {
  id: 'invite-arrival-accept',
  title: 'Принять знакомство',
  clientMode: 'bot-menu',
  notes: 'После онбординга: принять или отложить знакомство с пригласившим.',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteArrivalAccept} />;
}