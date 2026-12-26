import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySuggestPrompt } from './suggest-shared.js';

export const meta = {
  id: 'suggest-prompt',
  title: 'Дополнить',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySuggestPrompt} />;
}