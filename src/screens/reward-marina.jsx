import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyRewardMarinaStep } from './reward-shared.jsx';

export const meta = {
  id: 'reward-marina',
  title: 'Марина · награда',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyRewardMarinaStep} />;
}