import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalDescribeStep } from './external-shared.js';

export const meta = {
  id: 'external-describe',
  title: 'Описание',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalDescribeStep} />;
}