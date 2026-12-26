import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteArrivalOnboarding } from './invite-arrival-shared.js';

export const meta = {
  id: 'invite-arrival-onboarding',
  title: 'Онбординг по ссылке',
  clientMode: 'chat',
  notes: 'Тот же обязательный онбординг, что при свободной регистрации.',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteArrivalOnboarding} />;
}