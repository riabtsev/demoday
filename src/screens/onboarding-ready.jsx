import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyOnboardingMenuOpen } from './invite-shared.js';

export const meta = {
  id: 'onboarding-ready',
  title: 'Меню бота',
  clientMode: 'bot-menu-open',
  notes: 'Меню открыто + приглашение первого знакомого.',
};

export function Screen() {
  return <TelegramScreen messages={historyOnboardingMenuOpen} />;
}