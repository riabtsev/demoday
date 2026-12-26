import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteArrivalDecline } from './invite-arrival-shared.js';

export const meta = {
  id: 'invite-arrival-decline',
  title: 'Отклонить',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteArrivalDecline} />;
}
