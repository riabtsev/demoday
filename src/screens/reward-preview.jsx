import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyRewardPreviewStep } from './reward-shared.jsx';

export const meta = {
  id: 'reward-preview',
  title: 'Отложить баллы',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyRewardPreviewStep} />;
}