import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalPreviewWarnStep } from './external-shared.js';

export const meta = {
  id: 'external-preview-warn',
  title: 'Риск узнаваемости',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalPreviewWarnStep} />;
}