import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyAboutExamples, RETURN_ABOUT_NUDGE } from './onboarding-shared.js';

export const meta = {
  id: 'return-open',
  title: 'Открыл чат снова',
  clientMode: 'chat',
  notes: 'D-130: продолжаем обязательный онбординг с того же шага — текст о себе.',
};

export function Screen() {
  return (
    <TelegramScreen
      messages={[...historyAboutExamples, { text: RETURN_ABOUT_NUDGE, time: '16:02' }]}
    />
  );
}