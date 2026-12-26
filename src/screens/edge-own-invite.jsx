import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyEdgeOwnInvite } from './edge-shared.js';

export const meta = {
  id: 'edge-own-invite',
  title: 'Своя ссылка',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyEdgeOwnInvite} />;
}