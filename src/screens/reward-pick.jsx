import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyRewardPickStep } from './reward-shared.jsx';

export const meta = {
  id: 'reward-pick',
  title: 'Подбор за баллы',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyRewardPickStep} />;
}