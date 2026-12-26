import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutChangeNameStep } from './about-me-shared.jsx';

export const meta = {
  id: 'about-change-name',
  title: 'Имя в поиске',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutChangeNameStep} />;
}
