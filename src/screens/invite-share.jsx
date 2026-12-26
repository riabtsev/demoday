import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyInviteLink } from './invite-shared.js';

export const meta = {
  id: 'invite-share',
  title: 'Ссылка для друга',
  clientMode: 'bot-menu',
  notes: 'Сразу после онбординга: одна фраза + ссылка в формате code (тап → копирование).',
};

export function Screen() {
  return <TelegramScreen messages={historyInviteLink} />;
}