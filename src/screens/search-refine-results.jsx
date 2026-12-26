import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyRefineResultsStep } from './search-shared.jsx';

export const meta = {
  id: 'search-refine-results',
  title: 'После уточнения',
  clientMode: 'bot-menu',
  notes: 'Контекст запроса + пересортировка.',
};

export function Screen() {
  return <TelegramScreen messages={historyRefineResultsStep} />;
}