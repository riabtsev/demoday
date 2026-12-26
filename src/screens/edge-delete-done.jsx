import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyEdgeDeleteDoneStep } from './edge-shared.js';

export const meta = {
  id: 'edge-delete-done',
  title: 'После удаления',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyEdgeDeleteDoneStep} />;
}
