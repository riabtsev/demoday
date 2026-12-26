import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyReportStep } from './edge-interaction-shared.js';

export const meta = {
  id: 'edge-report',
  title: 'Жалоба',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyReportStep} />;
}
