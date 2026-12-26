import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutEditTextStep } from './about-me-shared.jsx';

export const meta = {
  id: 'about-edit-text',
  title: 'Изменить текст',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutEditTextStep} />;
}
