import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyExternalConsentStep } from './external-shared.js';

export const meta = {
  id: 'external-consent',
  title: 'Согласие',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyExternalConsentStep} />;
}
