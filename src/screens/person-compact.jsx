import { TelegramScreen } from '../components/TelegramScreen.jsx';

export const meta = {
  id: 'person-compact',
  title: 'Карточка человека',
  scenario: 'Поиск',
  notes:
    'Компактная карточка без полноценного профиля (отдельный экран профиля не нужен в MVP). Цепочка интро + действие «написать в Telegram». Общение — в Telegram.',
};

export function Screen() {
  return (
    <TelegramScreen
      messages={[
        {
          text: (
            <>
              <strong>Алексей К.</strong>
              {'\n'}
              Go · highload · fintech
              {'\n\n'}
              Совпадение с запросом: опыт highload и менторство по Go.
            </>
          ),
          time: '18:15',
        },
        {
          text: (
            <>
              <span style={{ color: '#8b939e', fontSize: 12 }}>Цепочка интро</span>
              {'\n'}
              Вы → <strong>Марина</strong> → <strong>Дима</strong> → Алексей
              {'\n\n'}
              Марина может сделать тёплое интро в общий чат или личку.
            </>
          ),
          time: '18:15',
        },
      ]}
      keyboardRows={[
        ['✉️ Написать в Telegram'],
        ['Попросить интро у Марины'],
        ['← К результатам'],
      ]}
    />
  );
}