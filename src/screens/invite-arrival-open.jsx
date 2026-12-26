import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteArrivalOpen } from './invite-arrival-shared.js';

export const meta = {
  id: 'invite-arrival-open',
  title: 'Вход по ссылке',
  clientMode: 'chat',
  notes: 'Порядок: Привет → представление бота → кто пригласил → дальше общий онбординг.',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteArrivalOpen} />;
}