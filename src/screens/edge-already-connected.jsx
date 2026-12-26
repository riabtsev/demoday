import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyEdgeAlreadyConnected } from './edge-shared.js';

export const meta = {
  id: 'edge-already-connected',
  title: 'Уже знакомы',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyEdgeAlreadyConnected} />;
}