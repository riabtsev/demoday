import { historyConnectionsList } from './connections-shared.js';

export const ADD_CHOICE = 'Кого добавить?';

export const EXTERNAL_NAME_PROMPT = 'Как его зовут? Имя увидишь только ты.';

export const EXTERNAL_DESC_PROMPT =
  'Расскажи о нём пару предложений: чем занимается, в чём разбирается.';

export const EXTERNAL_PREVIEW_PUBLIC = 'Автомеханик, чинит BMW, Казань.';

export const EXTERNAL_SAVED = 'Карточка сохранена. В «Мои связи» она отмечена как «без аккаунта».';

export const historyExternalChoice = [
  ...historyConnectionsList,
  { out: true, text: 'Добавить знакомого', time: '19:10' },
  {
    text: ADD_CHOICE,
    time: '19:10',
    keyboardRows: [['Отправить приглашение', 'Описать самому'], ['← К списку']],
  },
];

export const historyExternalName = [
  ...historyExternalChoice,
  { out: true, text: 'Описать самому', time: '19:11' },
  { text: EXTERNAL_NAME_PROMPT, time: '19:11', keyboardRows: [['Отмена']] },
];

export const historyExternalDescribe = [
  ...historyExternalName,
  { out: true, text: 'Игорь', time: '19:11' },
  { text: EXTERNAL_DESC_PROMPT, time: '19:11', keyboardRows: [['Отмена']] },
];

export const historyExternalPreview = [
  ...historyExternalDescribe,
  {
    out: true,
    text: 'Игорь, автомеханик, BMW, Казань, делает ТО и сложный ремонт.',
    time: '19:12',
  },
  {
    text: `Другие увидят:\n«${EXTERNAL_PREVIEW_PUBLIC}»`,
    time: '19:12',
    keyboardRows: [['Сохранить', 'Изменить'], ['Отмена']],
  },
];

export const historyExternalDone = [
  ...historyExternalPreview,
  { out: true, text: 'Сохранить', time: '19:12' },
  { text: EXTERNAL_SAVED, time: '19:12' },
];