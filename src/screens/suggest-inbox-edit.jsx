import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySuggestInboxEditStep } from './suggest-shared.js';

export const meta = {
  id: 'suggest-inbox-edit',
  title: 'Правка у Марины',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySuggestInboxEditStep} />;
}
