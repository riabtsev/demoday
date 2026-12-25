import { TelegramScreen } from '../components/TelegramScreen.jsx';

export const meta = {
  id: 'graph-empty',
  title: 'Пустой граф',
  scenario: 'Окружение',
  notes:
    'Без связей окружение пустое. Детализация графа необязательна в MVP. CTA — пригласить знакомых для взаимного знакомства (приглашение только для mutual).',
};

export function Screen() {
  return (
    <TelegramScreen
      messages={[
        {
          text: (
            <>
              <strong>Мои связи</strong>
              {'\n\n'}
              Пока здесь пусто — в сети нет ни одного знакомого.
              {'\n\n'}
              Пригласите человека, с которым вы уже знакомы: после его регистрации и онбординга появится взаимная связь.
            </>
          ),
          time: '18:10',
        },
      ]}
      keyboardRows={[
        ['➕ Пригласить знакомого'],
        ['🔍 Найти человека'],
        ['← Назад'],
      ]}
    />
  );
}