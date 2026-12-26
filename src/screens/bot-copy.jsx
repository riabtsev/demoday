import { TgBlockquote } from '../components/telegram-format.jsx';
import { HERO_NAME, MARINA_LABEL } from './search-story.js';

export const copySearchAfterConnect = (
  <>
    Напиши, кого ищешь — <i>своими словами</i>. Достаточно описать задачу или интерес.
  </>
);

export const copySearchOpenEmpty = (
  <>
    Готово. Чтобы было где искать, позови первого знакомого.
  </>
);

export const copySearchFooter = <i>Вот кого нашёл.</i>;

export const copySearchFooterRefine = (
  <>
    В Алматы нашёл <b>одного</b> человека. Ещё двое могут помочь, но они не оттуда.
  </>
);

export const copySearchFooterRefineHint = (
  <>
    <i>Я учёл город. Чтобы добавить ещё одно условие, нажми «Уточнить».</i>
  </>
);

export const copyAboutAckMore = (
  <>
    Поправить описание — в меню <b>О себе</b> (/about_me).
  </>
);

export const copyConnectionsIntro = (
  <>
    В твоей сети <b>двое</b> знакомых.
  </>
);

/** Единый текст активного запроса для предпросмотра и входящих */
export function copyActiveRequestQuote(heroName = HERO_NAME) {
  return `${heroName} ищет того, кто ходил на Эльбрус`;
}

export function copyActiveRequestPreview(heroName = HERO_NAME) {
  const quote = copyActiveRequestQuote(heroName);
  return (
    <>
      Знакомые получат:
      {'\n'}
      <TgBlockquote>{quote}</TgBlockquote>
    </>
  );
}

export function copySuggestInbox(fromName, quote) {
  return (
    <>
      <b>{fromName}</b> предлагает добавить о тебе:
      <TgBlockquote>{quote}</TgBlockquote>
    </>
  );
}

export function copyExternalPreviewPublic(publicText) {
  return (
    <>
      Другие увидят:
      {'\n'}
      <TgBlockquote>{publicText}</TgBlockquote>
    </>
  );
}

export function copyExternalPrivacyWarn() {
  return (
    <>
      По такому тексту знакомые могут <b>догадаться, кто это</b>. Переписать описание в более общем виде?
    </>
  );
}

export const copyDeleteAccountWarn = (
  <>
    <b>Удалится без восстановления:</b>
    <TgBlockquote>
      {`профиль и тексты о себе
связи с людьми и созданные тобой карточки
история поисков
неиспользованные приглашения`}
    </TgBlockquote>
    Вернуться можно, но всё начнётся с нуля.
  </>
);

export const copyInviteWaiting = (
  <>
    Когда вы оба подтвердите знакомство, сможете искать людей через знакомых друг друга.
  </>
);

export const copyFailEmptyNetwork = (
  <>
    Пока искать не через кого. Сохранить запрос до первого знакомства, максимум на 7 дней?
  </>
);

export function copyDeferredRetryOffer(query) {
  return (
    <>
      Теперь можно искать. Повторить сохранённый запрос «<i>{query}</i>»?
    </>
  );
}

export function copyActiveOlegInbox(heroName = HERO_NAME) {
  return (
    <>
      <TgBlockquote>{copyActiveRequestQuote(heroName)}</TgBlockquote>
    </>
  );
}

export function copyActiveForwardInbox() {
  return (
    <>
      <b>Олег</b> передал вопрос знакомого:
      <TgBlockquote>Кто ходил на Эльбрус?</TgBlockquote>
    </>
  );
}

export function copyPersonMarinaBody() {
  return (
    <>
      <b>{MARINA_LABEL}</b>
      {'\n'}
      Закупает кофе для сети магазинов. В сети с 24 декабря 2026.
    </>
  );
}

export function copySuggestPrompt(name = MARINA_LABEL) {
  return (
    <>
      Предложи дополнение к профилю {name}. Перед отправкой ты сможешь проверить текст.
    </>
  );
}