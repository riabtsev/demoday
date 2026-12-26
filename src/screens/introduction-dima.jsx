import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyIntroDimaStep } from './introduction-shared.jsx';

export const meta = {
  id: 'introduction-dima',
  title: 'Дима · разрешить чат',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyIntroDimaStep} />;
}