import { INVITE_LINK } from './invite-shared.js';
import { MARINA_LABEL, OLEG_LABEL } from './search-story.js';

export const CONNECTIONS_CMD = '/connections';

export const CONNECTIONS_INTRO = 'В твоей сети двое.';

export const PERSON_MARINA_ACTIONS = {
  text: `${MARINA_LABEL}\nПрямое знакомство`,
  time: '19:02',
  keyboardRows: [
    ['Написать', 'Дополнить'],
    ['Удалить из сети', 'Заблокировать'],
    ['← К списку'],
  ],
};

export const REMOVE_CONFIRM =
  'Вы оба перестанете искать через друг друга. Марине я об этом не напишу.';

export const BLOCK_CONFIRM =
  'Вы не увидите друг друга в поиске, и пути через Марину пропадут.';

export const historyConnectionsList = [
  { out: true, text: CONNECTIONS_CMD, time: '19:01' },
  {
    text: CONNECTIONS_INTRO,
    time: '19:01',
    keyboardRows: [
      [MARINA_LABEL, OLEG_LABEL],
      ['Добавить знакомого'],
      ['Приглашения · 1'],
    ],
  },
];

export const historyConnectionsMarina = [
  ...historyConnectionsList,
  { out: true, text: MARINA_LABEL, time: '19:02' },
  PERSON_MARINA_ACTIONS,
];

export const historyConnectionsRemove = [
  ...historyConnectionsMarina,
  { out: true, text: 'Удалить из сети', time: '19:03' },
  {
    text: REMOVE_CONFIRM,
    time: '19:03',
    keyboardRows: [['Удалить', 'Отмена']],
  },
];

export const historyConnectionsBlock = [
  ...historyConnectionsMarina,
  { out: true, text: 'Заблокировать', time: '19:04' },
  {
    text: BLOCK_CONFIRM,
    time: '19:04',
    keyboardRows: [['Заблокировать', 'Отмена']],
  },
];

export const historyConnectionsInvites = [
  ...historyConnectionsList,
  { out: true, text: 'Приглашения · 1', time: '19:05' },
  {
    text: `Активная ссылка · создана 24 дек\n${INVITE_LINK}`,
    time: '19:05',
    copyable: true,
    keyboardRows: [['Скопировать', 'Отозвать'], ['← К списку']],
  },
];