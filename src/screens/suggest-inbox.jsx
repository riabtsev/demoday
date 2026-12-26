import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySuggestInboxMarina } from './suggest-shared.js';

export const meta = {
  id: 'suggest-inbox',
  title: 'У Марины',
  clientMode: 'bot-menu',
  notes: 'Точка зрения получателя дополнения.',
};

export function Screen() {
  return <TelegramScreen messages={historySuggestInboxMarina} />;
}