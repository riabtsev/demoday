import { chatMessages, tapButton } from '../components/story-step.js';
import { copyConnectionsIntro, copyPersonMarinaBody } from './bot-copy.jsx';
import { INVITE_LINK_ACTIVE } from './invite-shared.js';
import { MARINA_LABEL, OLEG_LABEL } from './search-story.js';

export const CONNECTIONS_CMD = '/connections';

export const REMOVE_CONFIRM =
  'Вы больше не сможете искать людей друг через друга. Марине я об этом не напишу. Вернуть можно только новой ссылкой.';

export const BLOCK_CONFIRM =
  'Вы не увидите друг друга в поиске, и пути через Марину пропадут. Марине я об этом не напишу.';

export const REVOKE_DONE =
  'Приглашение отозвано. По этой ссылке уже нельзя принять приглашение.';

export const BLOCKED_INTRO = 'Здесь те, кого ты скрыл из поиска.';

export const REMOVE_DONE = 'Марина удалена из сети. Вернуть можно только новой ссылкой.';

export const BLOCK_DONE = 'Марина заблокирована. Я не отправлю ей уведомление.';

export const OPEN_REQUEST_BAR = 'Мой запрос (открыт)';

export const historyConnectionsList = [
  { out: true, text: CONNECTIONS_CMD, time: '19:01' },
  {
    text: copyConnectionsIntro,
    time: '19:01',
    keyboardRows: [
      [MARINA_LABEL, OLEG_LABEL],
      [OPEN_REQUEST_BAR],
      ['Добавить знакомого'],
      ['Приглашения (1)'],
      ['Заблокированные'],
    ],
  },
];

export const historyConnectionsMarinaStep = chatMessages(
  historyConnectionsList,
  tapButton(MARINA_LABEL, '19:02'),
  {
    text: copyPersonMarinaBody(),
    time: '19:02',
    keyboardRows: [
      ['Написать', 'Дополнить'],
      ['Предложить стать близкими'],
      ['Удалить из сети', 'Заблокировать'],
      ['Пожаловаться'],
      ['← К списку'],
    ],
  },
);

const marinaProfileWithActions = {
  text: copyPersonMarinaBody(),
  time: '19:02',
  keyboardRows: [
    ['Написать', 'Дополнить'],
    ['Предложить стать близкими'],
    ['Удалить из сети', 'Заблокировать'],
    ['Пожаловаться'],
    ['← К списку'],
  ],
};

const marinaActionsContext = chatMessages(
  historyConnectionsList,
  tapButton(MARINA_LABEL, '19:02'),
  marinaProfileWithActions,
);

export const historyConnectionsRemoveStep = chatMessages(
  marinaActionsContext,
  tapButton('Удалить из сети', '19:03'),
  {
    text: REMOVE_CONFIRM,
    time: '19:03',
    keyboardRows: [['Удалить', 'Отмена']],
  },
);

export const historyConnectionsBlockStep = chatMessages(
  marinaActionsContext,
  tapButton('Заблокировать', '19:04'),
  {
    text: BLOCK_CONFIRM,
    time: '19:04',
    keyboardRows: [['Заблокировать', 'Отмена']],
  },
);

export const historyConnectionsRemoveDoneStep = chatMessages(
  historyConnectionsRemoveStep,
  tapButton('Удалить', '19:03'),
  { text: REMOVE_DONE, time: '19:03' },
);

export const historyConnectionsBlockDoneStep = chatMessages(
  historyConnectionsBlockStep,
  tapButton('Заблокировать', '19:04'),
  { text: BLOCK_DONE, time: '19:04' },
);

export const historyConnectionsInvitesStep = chatMessages(
  historyConnectionsList,
  tapButton('Приглашения (1)', '19:05'),
  {
    text: `Новая ссылка, создана 26 дек\n${INVITE_LINK_ACTIVE}`,
    time: '19:05',
    copyable: true,
    keyboardRows: [['Скопировать', 'Отозвать'], ['← К списку']],
  },
);

export const historyConnectionsRevokeStep = chatMessages(
  historyConnectionsInvitesStep,
  tapButton('Отозвать', '19:06'),
  {
    text: 'Отозвать это приглашение? По ссылке нельзя будет его принять.',
    time: '19:06',
    keyboardRows: [['Отозвать', 'Отмена']],
  },
);

export const historyConnectionsRevokeDoneStep = chatMessages(
  historyConnectionsRevokeStep,
  tapButton('Отозвать', '19:06'),
  { text: REVOKE_DONE, time: '19:06' },
);

export const historyConnectionsBlockedStep = chatMessages(
  historyConnectionsList,
  tapButton('Заблокированные', '19:07'),
  {
    text: BLOCKED_INTRO,
    time: '19:07',
    keyboardRows: [['Алексей К.'], ['← К списку']],
  },
);

export const historyConnectionsUnblockStep = chatMessages(
  historyConnectionsBlockedStep,
  tapButton('Алексей К.', '19:08'),
  {
    text: 'Алексей К. Знакомство не восстановится — только новой ссылкой.',
    time: '19:08',
    keyboardRows: [['Разблокировать'], ['← Назад']],
  },
);

export const historyConnectionsMarina = historyConnectionsMarinaStep;
export const historyConnectionsRemove = historyConnectionsRemoveStep;
export const historyConnectionsBlock = historyConnectionsBlockStep;
export const historyConnectionsInvites = historyConnectionsInvitesStep;