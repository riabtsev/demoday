import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteArrivalAboutReply } from './invite-arrival-shared.js';

export const meta = {
  id: 'invite-arrival-onboarding',
  title: 'Онбординг (инвайт)',
  clientMode: 'chat',
  notes: 'Тот же обязательный онбординг, что при свободной регистрации.',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteArrivalAboutReply} />;
}