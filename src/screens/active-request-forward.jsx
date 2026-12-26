import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyActiveForward } from './active-request-shared.js';

export const meta = {
  id: 'active-request-forward',
  title: 'Переслать дальше',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyActiveForward} />;
}