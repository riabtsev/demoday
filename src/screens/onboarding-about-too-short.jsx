import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutTooShort } from './onboarding-shared.js';

export const meta = {
  id: 'onboarding-about-too-short',
  title: 'О себе — мало',
  clientMode: 'chat',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutTooShort} />;
}