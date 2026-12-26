import { chatMessages, tapButton } from '../components/story-step.js';
import { historyConnectionsList } from './connections-shared.js';
import { historySearchBmwStep } from './search-shared.jsx';
import { OLEG_LABEL } from './search-story.js';

export const ADD_CHOICE = 'Кого добавить?';

export const EXTERNAL_TOPIC_PROMPT = 'По какой теме ты можешь помочь со знакомством?';

export const EXTERNAL_TOPIC_SAVED =
  'Твои прямые знакомые увидят «Олег Т. может познакомить со специалистом по ремонту авто».';

export const EXTERNAL_NIKITA_ASK_PREVIEW =
  'Олег сможет показать этот текст знакомому вне бота.';

export const EXTERNAL_NIKITA_ASK_TEXT = 'Ищу мастера для замены масла в BMW. Кто может помочь?';

export const EXTERNAL_OLEG_INBOX =
  'Никита просит спросить твоего знакомого.';

export const EXTERNAL_OLEG_AGREE = 'Олег сам спросит знакомого. Дальше договоритесь в вашем чате.';

export const historyExternalChoiceStep = chatMessages(
  historyConnectionsList,
  tapButton('Добавить знакомого', '19:10'),
  {
    text: ADD_CHOICE,
    time: '19:10',
    keyboardRows: [['Отправить приглашение', 'Знакомого нет в боте'], ['← К списку']],
  },
);

export const historyExternalTopicStep = chatMessages(
  historyExternalChoiceStep,
  tapButton('Знакомого нет в боте', '19:11'),
  {
    text: EXTERNAL_TOPIC_PROMPT,
    time: '19:11',
    keyboardRows: [['Ремонт авто'], ['Открытие бизнеса'], ['Отмена']],
  },
);

export const historyExternalTopicSaveStep = chatMessages(
  historyExternalTopicStep,
  tapButton('Ремонт авто', '19:11'),
  {
    text: EXTERNAL_TOPIC_SAVED,
    time: '19:11',
    keyboardRows: [['Сохранить'], ['Изменить тему'], ['Отмена']],
  },
);

export const historyExternalBmwAskStep = chatMessages(
  historySearchBmwStep,
  tapButton('Спросить Олега', '18:22'),
  {
    text: (
      <>
        {EXTERNAL_NIKITA_ASK_PREVIEW}
        {'\n\n'}
        «{EXTERNAL_NIKITA_ASK_TEXT}»
      </>
    ),
    time: '18:22',
    keyboardRows: [['Разрешить и отправить'], ['Изменить'], ['Отмена']],
  },
);

export const historyExternalOlegInboxStep = chatMessages(
  historyExternalBmwAskStep,
  tapButton('Разрешить и отправить', '18:23'),
  {
    text: (
      <>
        {EXTERNAL_OLEG_INBOX}
        {'\n\n'}
        «{EXTERNAL_NIKITA_ASK_TEXT}»
      </>
    ),
    time: '18:23',
    keyboardRows: [['Спрошу сам'], ['Не смогу'], ['Пожаловаться']],
  },
  tapButton('Спрошу сам', '18:24'),
  {
    text: EXTERNAL_OLEG_AGREE,
    time: '18:24',
    keyboardRows: [['Написать Олегу']],
  },
);

export const historyExternalListStep = chatMessages(
  historyExternalTopicSaveStep,
  tapButton('Сохранить', '19:12'),
  {
    text: `/connections → Могу познакомить\n· Ремонт авто`,
    time: '19:12',
    keyboardRows: [['Ремонт авто'], ['← К списку']],
  },
);

export const historyExternalChoice = historyExternalChoiceStep;
export const historyExternalName = historyExternalTopicSaveStep;
export const historyExternalDescribeStep = historyExternalBmwAskStep;
export const historyExternalPreview = historyExternalOlegInboxStep;
export const historyExternalDoneStep = historyExternalListStep;
export const historyExternalDone = historyExternalDoneStep;
export const historyExternalCardStep = historyExternalListStep;
export const historyExternalPreviewWarnStep = historyExternalTopicSaveStep;