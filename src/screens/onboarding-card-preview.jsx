import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyCardPreview } from './onboarding-shared.js';

export const meta = {
  id: 'onboarding-card-preview',
  title: 'Черновик карточки',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyCardPreview} />;
}