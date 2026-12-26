import { TelegramScreen } from '../components/TelegramScreen.jsx';
import { SEARCH_AFTER_CONNECT } from './invite-shared.js';

export const meta = {
  id: 'home-search',
  title: 'Главное — поиск',
  scenario: 'Навигация',
  notes: 'Устаревший мок: поиск только текстом в чате, меню — О себе и Мои связи.',
};

export function Screen() {
  return (
    <TelegramScreen
      messages={[{ text: SEARCH_AFTER_CONNECT, time: '18:05' }]}
    />
  );
}