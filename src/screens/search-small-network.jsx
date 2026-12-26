import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { historySearchSmallNetworkStep } from './search-shared.jsx';

export const meta = {
  id: 'search-small-network',
  title: 'Маленькая сеть',
  clientMode: 'bot-menu',
};

export function Screen() {
  return <TelegramScreen messages={historySearchSmallNetworkStep} />;
}
