import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySuggestDeclinedMarinaStep } from './suggest-shared.js';

export const meta = {
  id: 'suggest-declined',
  title: 'Отклонено',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySuggestDeclinedMarinaStep} />;
}
