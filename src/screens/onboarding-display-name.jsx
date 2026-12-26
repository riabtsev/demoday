import { TelegramScreen } from '../components/TelegramScreen.jsx';
import {
  DISPLAY_PUBLIC,
  DISPLAY_TG_FIRST,
  buildDisplayNamePromptHistory,
  historyGifHow,
} from './onboarding-shared.js';

export const meta = {
  id: 'onboarding-display-name',
  title: 'Имя в сети',
  clientMode: 'chat',
  notes: 'Имя из Telegram → подтвердить, как показывать в поиске (Да / Изменить).',
};

const messages = buildDisplayNamePromptHistory(
  historyGifHow,
  DISPLAY_TG_FIRST,
  DISPLAY_PUBLIC,
  '16:46',
);

export function Screen() {
  return <TelegramScreen messages={messages} />;
}