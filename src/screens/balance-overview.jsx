import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historyBalanceOverview } from './balance-shared.jsx';

export const meta = {
  id: 'balance-overview',
  title: 'Баланс',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historyBalanceOverview} />;
}