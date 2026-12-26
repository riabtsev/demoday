import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteArrivalRace } from './invite-arrival-shared.js';

export const meta = {
  id: 'invite-arrival-race',
  title: 'Ссылка занята',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteArrivalRace} />;
}
