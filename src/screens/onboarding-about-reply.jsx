import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutReply } from './onboarding-shared.js';

export const meta = {
  id: 'onboarding-about-reply',
  title: 'О себе — ответ',
  clientMode: 'chat',
  notes: 'Пользователь отправил одно сообщение; бот кратко подтверждает. Характеристики извлекает AI без подтверждения списком.',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutReply} />;
}