import { TelegramScreen } from '../components/TelegramScreen.jsx';

export const meta = {
  id: 'onboarding-about',
  title: 'Расскажите о себе',
  scenario: 'Онбординг',
  notes:
    'Обязательный короткий текст о себе после регистрации. Пример снижает порог входа; кнопка «Использовать пример» как в prototype_64:04. После текста — авто-характеристики и доступ к приложению.',
};

const example =
  'Работаю продуктом в финтехе, люблю бег и настолки. Ищу людей для обмена опытом по data-driven продуктам.';

export function Screen() {
  return (
    <TelegramScreen
      messages={[
        {
          text: (
            <>
              Привет! Я помогу находить людей через ваше окружение.
              {'\n\n'}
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
      keyboardRows={[['Использовать пример'], ['Пропустить пример']]}
    />
  );
}