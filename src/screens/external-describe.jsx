import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalDescribeStep } from './external-shared.jsx';

export const meta = {
  id: 'external-describe',
  title: 'BMW · спросить Олега',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalDescribeStep} />;
}