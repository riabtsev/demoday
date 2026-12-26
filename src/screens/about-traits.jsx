import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutTraits } from './about-me-shared.jsx';

export const meta = {
  id: 'about-traits',
  title: 'Поправить список',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutTraits} />;
}