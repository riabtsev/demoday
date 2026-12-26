import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalTopicStep } from './external-shared.jsx';

export const meta = {
  id: 'external-topic',
  title: 'Тема помощи',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalTopicStep} />;
}
