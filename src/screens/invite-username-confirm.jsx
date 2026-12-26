import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteAcceptedFromUsername } from './invite-shared.js';

export const meta = {
  id: 'invite-username-confirm',
  title: 'Подтвердить (username)',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteAcceptedFromUsername} />;
}