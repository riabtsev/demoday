import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyEdgeReturnOnboarding } from './edge-shared.js';

export const meta = {
  id: 'edge-return',
  title: 'Вернулись к онбордингу',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyEdgeReturnOnboarding} />;
}