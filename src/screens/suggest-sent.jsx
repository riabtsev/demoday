import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySuggestSent } from './suggest-shared.js';

export const meta = {
  id: 'suggest-sent',
  title: 'Отправлено',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySuggestSent} />;
}