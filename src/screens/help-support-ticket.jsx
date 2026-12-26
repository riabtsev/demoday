import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySupportTicket } from './help-support-shared.js';

export const meta = {
  id: 'help-support-ticket',
  title: 'Обращение № 104',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySupportTicket} />;
}