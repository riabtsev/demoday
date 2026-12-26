import { chatMessages, tapButton } from '../components/story-step.js';
import { copyExternalPreviewPublic, copyExternalPrivacyWarn } from './bot-copy.jsx';
import { historyConnectionsList } from './connections-shared.js';
import { IGOR_LABEL } from './search-story.js';

export const ADD_CHOICE = 'Кого добавить?';

export const EXTERNAL_CONSENT =
  'Он в курсе, что ты расскажешь о нём в сети? Если нет — лучше сначала спросить.';

export const EXTERNAL_NAME_PROMPT = 'Как его зовут? Имя увидишь только ты.';

export const EXTERNAL_DESC_PROMPT =
  'Расскажи о нём пару предложений: чем занимается, в чём разбирается.';

export const EXTERNAL_PREVIEW_PUBLIC = 'Автомеханик, BMW, Казань.';

export const EXTERNAL_PREVIEW_GENERAL = 'Автомеханик, обслуживает иномарки.';

export const EXTERNAL_SAVED = 'Карточка сохранена. В «Мои знакомые» — пометка «без аккаунта».';

export const EXTERNAL_REGISTERED_HINT =
  'Если Игорь сам зарегистрируется, старую карточку можно удалить.';

export const historyExternalChoiceStep = chatMessages(
  historyConnectionsList,
  tapButton('Добавить знакомого', '19:10'),
  {
    text: ADD_CHOICE,
    time: '19:10',
    keyboardRows: [['Отправить приглашение', 'Описать самому'], ['← К списку']],
  },
);

export const historyExternalConsentStep = chatMessages(
  historyExternalChoiceStep,
  tapButton('Описать самому', '19:11'),
  {
    text: EXTERNAL_CONSENT,
    time: '19:11',
    keyboardRows: [['Да, в курсе', 'Отмена']],
  },
);

export const historyExternalNameStep = chatMessages(
  historyExternalConsentStep,
  tapButton('Да, в курсе', '19:11'),
  { text: EXTERNAL_NAME_PROMPT, time: '19:11', keyboardRows: [['Отмена']] },
);

export const historyExternalDescribeStep = chatMessages(
  historyExternalNameStep,
  { out: true, text: 'Игорь', time: '19:11' },
  { text: EXTERNAL_DESC_PROMPT, time: '19:11', keyboardRows: [['Отмена']] },
);

export const historyExternalPreviewWarnStep = chatMessages(
  historyExternalDescribeStep,
  {
    out: true,
    text: 'Игорь, автомеханик, BMW, Казань, делает ТО и сложный ремонт.',
    time: '19:12',
  },
  {
    text: copyExternalPrivacyWarn(),
    time: '19:12',
    keyboardRows: [['Убрать подробности', 'Оставить как есть'], ['Отмена']],
  },
);

export const historyExternalPreviewStep = chatMessages(
  historyExternalPreviewWarnStep,
  tapButton('Убрать подробности', '19:12'),
  {
    text: copyExternalPreviewPublic(EXTERNAL_PREVIEW_GENERAL),
    time: '19:12',
    keyboardRows: [['Сохранить', 'Изменить'], ['Отмена']],
  },
);

export const historyExternalDoneStep = chatMessages(
  historyExternalPreviewStep,
  tapButton('Сохранить', '19:12'),
  { text: EXTERNAL_SAVED, time: '19:12' },
);

export const historyExternalListStep = chatMessages(historyExternalDoneStep, {
  text: `Мои знакомые\nМарина П., Олег Т.\n${IGOR_LABEL}`,
  time: '19:13',
  keyboardRows: [[IGOR_LABEL], ['← К списку']],
});

export const historyExternalCardStep = chatMessages(
  historyExternalListStep,
  tapButton(IGOR_LABEL, '19:14'),
  {
    text: `${IGOR_LABEL}\n\n${EXTERNAL_PREVIEW_GENERAL}\n\n${EXTERNAL_REGISTERED_HINT}`,
    time: '19:14',
    keyboardRows: [['Изменить', 'Удалить'], ['← К списку']],
  },
);

export const historyExternalChoice = historyExternalChoiceStep;
export const historyExternalConsent = historyExternalConsentStep;
export const historyExternalName = historyExternalNameStep;
export const historyExternalDescribe = historyExternalDescribeStep;
export const historyExternalPreview = historyExternalPreviewStep;
export const historyExternalDone = historyExternalDoneStep;