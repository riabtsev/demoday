import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySuggestAcceptedNikita } from './suggest-shared.js';

export const meta = {
  id: 'suggest-accepted',
  title: 'Принято',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySuggestAcceptedNikita} />;
}