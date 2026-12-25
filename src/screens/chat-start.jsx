import { TelegramScreen } from '../components/TelegramScreen.jsx';

export const meta = {
  id: 'chat-start',
  title: '/start и ответ бота',
  notes:
    'После «Запустить» в чат уходит /start (это делает Telegram). Бот приветствует и ведёт в онбординг.',
};

export function Screen() {
  return (
    <TelegramScreen
      messages={[
        { out: true, text: '/start', time: '18:01' },
        {
          text: (
            <>
              Привет! Я <strong>prototype_64:04</strong> — помогу находить людей через ваше окружение знакомств.
              {'\n\n'}
              Сейчас попрошу коротко рассказать о себе, и можно искать.
            </>
          ),
          time: '18:01',
        },
      ]}
    />
  );
}