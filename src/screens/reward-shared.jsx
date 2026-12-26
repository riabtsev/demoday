import { chatMessages, tapButton } from '../components/story-step.js';
import { MARINA_LABEL } from './search-story.js';
import { historyFailNoMatchStep } from './search-fail-shared.js';

export const historyRewardPickStep = chatMessages(
  historyFailNoMatchStep,
  tapButton('Попросить подобрать человека', '18:25'),
  {
    text: `Кого спросить? Доступна ${MARINA_LABEL}.`,
    time: '18:25',
    keyboardRows: [[MARINA_LABEL], ['Отмена']],
  },
);

export const historyRewardPreviewStep = chatMessages(
  historyRewardPickStep,
  tapButton(MARINA_LABEL, '18:25'),
  {
    text: (
      <>
        <b>Награду получит {MARINA_LABEL}.</b>
        {'\n\n'}
        «Ищу человека, который договаривался с поставщиками кофе об отсрочке платежа. Можно обсудить
        это за 15 минут?»
        {'\n\n'}
        Отложу 40 баллов из 120. Марина предложит одного знакомого. Переведу баллы Марине, когда вы с
        собеседником подтвердите разговор.
      </>
    ),
    time: '18:25',
    keyboardRows: [['Отложить 40 и отправить'], ['Изменить'], ['Отмена']],
  },
);

export const historyRewardMarinaStep = chatMessages(
  historyRewardPreviewStep,
  tapButton('Отложить 40 и отправить', '18:26'),
  {
    text: 'Никита предлагает 40 баллов за знакомство. Баллы получишь, когда оба собеседника подтвердят разговор.',
    time: '18:26',
    keyboardRows: [['Предложить знакомого'], ['Не смогу'], ['Условия']],
  },
);