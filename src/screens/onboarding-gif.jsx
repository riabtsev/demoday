import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyGifHow } from './onboarding-shared.js';

export const meta = {
  id: 'onboarding-gif',
  title: 'Гифка: как устроено',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyGifHow} />;
}