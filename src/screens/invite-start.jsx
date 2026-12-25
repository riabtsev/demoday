import { TelegramScreen } from '../components/TelegramScreen.jsx';

export const meta = {
  id: 'invite-start',
  title: 'Пригласить знакомого',
  scenario: 'Окружение',
  notes:
    'Приглашение только для взаимного знакомства. Для нового пользователя связь появляется после онбординга и принятия приглашения. Ссылка/пересылка в Telegram.',
};

export function Screen() {
  return (
    <TelegramScreen
      messages={[
        {
          text: (
            <>
              <strong>Пригласить знакомого</strong>
              {'\n\n'}
              Отправьте ссылку человеку, с которым вы уже знакомы. Когда он зарегистрируется и примет приглашение, вы появитесь друг у друга в связях.
            </>
          ),
          time: '18:20',
        },
        {
          text: 't.me/prototype_64_04_bot?start=inv_ab12cd',
          time: '18:20',
        },
      ]}
      keyboardRows={[
        ['Поделиться ссылкой'],
        ['Скопировать ссылку'],
        ['← Назад'],
      ]}
    />
  );
}