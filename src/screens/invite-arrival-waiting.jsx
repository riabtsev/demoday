import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteArrivalWaiting } from './invite-arrival-shared.js';

export const meta = {
  id: 'invite-arrival-waiting',
  title: 'Ждём Никиту',
  clientMode: 'bot-menu',
  notes: 'Марина приняла; связь появится после подтверждения автором.',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteArrivalWaiting} />;
}