import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutOverview } from './about-me-shared.jsx';

export const meta = {
  id: 'about-overview',
  title: '/about_me',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutOverview} />;
}