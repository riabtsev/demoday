import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutInterview } from './about-me-shared.jsx';

export const meta = {
  id: 'about-interview',
  title: 'Мини-интервью',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutInterview} />;
}