import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySuggestPreviewStep } from './suggest-shared.js';

export const meta = {
  id: 'suggest-preview',
  title: 'Проверка дополнения',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySuggestPreviewStep} />;
}