import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutExamples } from './onboarding-shared.js';

export const meta = {
  id: 'onboarding-about-examples',
  title: 'О себе — примеры',
  clientMode: 'chat',
  notes: 'Гифка с разными формулировками «о себе».',
};

export function Screen() {
  return <TelegramScreen messages={historyAboutExamples} />;
}