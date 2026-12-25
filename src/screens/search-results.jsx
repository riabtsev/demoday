import { TelegramScreen } from '../components/TelegramScreen.jsx';

function PersonCard({ name, why, path }) {
  return (
    <div className="inline-card">
      <strong>{name}</strong>
      {why}
      <div className="path-hint">через {path}</div>
    </div>
  );
}

export const meta = {
  id: 'search-results',
  title: 'Результаты поиска',
  scenario: 'Поиск',
  notes:
    '2–3 карточки в баббле: почему человек подходит под запрос + путь выхода «через …». Люди — бабблы, знакомства — линии; минимум служебного UI.',
};

export function Screen() {
  return (
    <TelegramScreen
      messages={[
        {
          text: 'Нашёл 3 человека в вашем окружении:',
          time: '18:14',
        },
        {
          text: (
            <>
              <PersonCard
                name="Алексей К."
                why="Go, highload, 6 лет в fintech; помогал с миграцией на k8s."
                path="Марина → Дима"
              />
              <PersonCard
                name="Ирина В."
                why="Backend lead, опыт нагрузочного тестирования и SRE."
                path="Марина"
              />
              <PersonCard
                name="Павел М."
                why="Пишет на Go, открыт к созвонам по архитектуре."
                path="Коля → Оля → Павел"
              />
            </>
          ),
          time: '18:14',
        },
      ]}
      keyboardRows={[
        ['Алексей К.', 'Ирина В.'],
        ['Павел М.'],
        ['Новый запрос'],
      ]}
    />
  );
}