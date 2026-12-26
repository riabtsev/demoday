import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteArrivalDone } from './invite-arrival-shared.js';

export const meta = {
  id: 'invite-arrival-done',
  title: 'В связях',
  clientMode: 'bot-menu',
  notes: 'Токен расходован, взаимное ребро с пригласившим.',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteArrivalDone} />;
}