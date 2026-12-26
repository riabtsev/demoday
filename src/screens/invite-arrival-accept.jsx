import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteArrivalAccept } from './invite-arrival-shared.js';

export const meta = {
  id: 'invite-arrival-accept',
  title: 'Принять знакомство',
  clientMode: 'bot-menu',
  notes: 'После онбординга: связь с пригласившим только после принятия (§7.1).',
};

export function Screen() {
  return (
    <TelegramScreen
      messages={historyInviteArrivalAccept}
      keyboardRows={[['Принять знакомство']]}
    />
  );
}