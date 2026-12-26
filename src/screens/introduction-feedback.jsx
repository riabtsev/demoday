import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyIntroFeedbackStep } from './introduction-shared.jsx';

export const meta = {
  id: 'introduction-feedback',
  title: 'Написал Диме?',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyIntroFeedbackStep} />;
}