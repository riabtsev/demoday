import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutTraitEditStep } from './about-me-shared.jsx';

export const meta = {
  id: 'about-trait-edit',
  title: 'Правка пункта',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutTraitEditStep} />;
}
