import { TelegramScreen } from '../components/TelegramScreen.jsx';

export const meta = {
  id: 'search-query',
  title: 'Ввод запроса',
  scenario: 'Поиск',
  notes:
    'Пользователь вводит свободный текстовый запрос (не тяжёлая анкета). Бот ждёт сообщение в чате; подсказки про формулировку.',
};

export function Screen() {
  return (
    <TelegramScreen
      messages={[
        {
          text: 'Опишите, кого ищете — как вопрос другу.',
          time: '18:12',
        },
        {
          text: 'Например: «нужен ментор по продукту в edtech» или «ищу дизайнера для стартапа на выходных».',
          time: '18:12',
        },
        {
          out: true,
          text: 'нужен бэкенд на Go, кто помогал бы с highload',
          time: '18:13',
        },
        {
          text: 'Ищу в вашей сети…',
          time: '18:13',
        },
      ]}
      keyboardRows={[['Отмена']]}
    />
  );
}