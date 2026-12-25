import { TelegramScreen } from '../components/TelegramScreen.jsx';

export const meta = {
  id: 'onboarding-about',
  title: 'Расскажите о себе',
  notes:
    'Обязательный короткий текст. Пример и «Использовать пример» как в текущем боте. Дальше — авто-характеристики и доступ к приложению.',
};

const example =
  'Работаю продуктом в финтехе, люблю бег и настолки. Ищу людей для обмена опытом по data-driven продуктам.';

export function Screen() {
  return (
    <TelegramScreen
      messages={[
        { out: true, text: '/start', time: '18:01' },
        {
          text: 'Привет! Я prototype_64:04 — помогу находить людей через ваше окружение знакомств.',
          time: '18:01',
        },
        {
          text: (
            <>
              <strong>Расскажите о себе</strong> — пару предложений: чем занимаетесь, что ищете, чем можете быть полезны.
            </>
          ),
          time: '18:02',
        },
        {
          text: (
            <>
              <span style={{ color: '#8b939e', fontSize: 12 }}>Пример:</span>
              {'\n'}
              {example}
            </>
          ),
          time: '18:02',
        },
      ]}
      keyboardRows={[['Использовать пример']]}
    />
  );
}