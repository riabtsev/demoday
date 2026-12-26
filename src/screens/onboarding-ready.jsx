import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteWaiting as historyOnboardingReady } from './invite-shared.js';

export const meta = {
  id: 'onboarding-ready',
  title: 'Меню бота',
  clientMode: 'bot-menu',
  notes: 'Меню бота + сразу ссылка на приглашение, если связей ещё нет.',
};

export function Screen() {
  return <TelegramScreen messages={historyOnboardingReady} />;
}