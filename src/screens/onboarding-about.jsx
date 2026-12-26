import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutPrompt } from './onboarding-shared.js';

export const meta = {
  id: 'onboarding-about',
  title: 'О себе — запрос',
  clientMode: 'chat',
  notes:
    'Обязательный шаг: два коротких сообщения-запроса, без анкеты и кнопок. До ответа поиск недоступен (D-130).',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutPrompt} />;
}