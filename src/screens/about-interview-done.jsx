import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutInterviewDone } from './about-me-shared.jsx';

export const meta = {
  id: 'about-interview-done',
  title: 'После раунда',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutInterviewDone} />;
}