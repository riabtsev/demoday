import { TelegramScreen } from '../components/TelegramScreen.jsx';

export const meta = {
  id: 'active-request-teaser',
  title: 'Активный запрос',
  scenario: 'Навигация',
  notes:
    'Заглушка раздела «Активный запрос» (PRD §20): показывает текущий открытый запрос и статус, без полной реализации в MVP-моке.',
};

export function Screen() {
  return (
    <TelegramScreen
      messages={[
        {
          text: (
            <>
              <strong>Активный запрос</strong>
              {'\n\n'}
              «бэкенд на Go, highload»
              {'\n\n'}
              Статус: <em>в работе</em> — 2 отклика, 1 интро в процессе.
            </>
          ),
          time: '18:25',
        },
        {
          text: 'Полный трекинг запросов появится в следующих версиях. Сейчас можно вернуться к поиску или результатам.',
          time: '18:25',
        },
      ]}
      keyboardRows={[
        ['К результатам'],
        ['Новый поиск'],
        ['← В меню'],
      ]}
    />
  );
}