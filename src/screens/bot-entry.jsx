import { BotEntryEmpty, BotStartBar } from '../components/BotStartBar.jsx';

export const meta = {
  id: 'bot-entry',
  title: 'Вход в бота',
  notes:
    'Реальный первый экран Telegram: открыли бота по ссылке или поиску, истории ещё нет — только системная кнопка «Запустить».',
};

export function Screen() {
  return (
    <>
      <BotEntryEmpty />
      <BotStartBar />
    </>
  );
}