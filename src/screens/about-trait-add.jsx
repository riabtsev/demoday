import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutTraitAddStep } from './about-me-shared.jsx';

export const meta = {
  id: 'about-trait-add',
  title: 'Добавить пункт',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutTraitAddStep} />;
}
