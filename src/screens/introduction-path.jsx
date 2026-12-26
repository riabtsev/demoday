import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyIntroPathStep } from './introduction-shared.jsx';

export const meta = {
  id: 'introduction-path',
  title: 'Никита · выбор пути',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyIntroPathStep} />;
}