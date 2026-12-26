export const WELCOME =
  'Привет! Я 64:04–search. Помогаю находить людей в твоей сети реальных знакомств — и показываю, как на них выйти.';

export const NETWORK_WHY = 'Зачем тебе эта сеть?';

/** Вторая гифка: вступление + продолжения по кругу */
export const BENEFIT_LEAD = 'Например ты можешь:';

export const BENEFIT_CASES = [
  'увидеть, кто из окружения подходит под запрос и почему',
  'найти человека с нужным опытом — среди знакомых и их связей',
  'выйти на специалиста через своих, без холодных сообщений',
  'спросить совет у того, кто уже проходил похожий путь',
  'найти путь в нужную компанию цепочкой взаимных знакомств',
  'найти исполнителя или рекомендацию не из интернета, а из сети',
  'понять, какому знакомому написать первым, чтобы дойти до человека',
];

/** Длительность одного слайда в гифках (сек.) — с запасом на чтение */
export const HOW_GIF_STEP_SEC = 6;
export const BENEFIT_GIF_STEP_SEC = 4.5;

/** Первая гифка: три шага продукта */
export const HOW_GIF_EYEBROW = 'Как это устроено';

export const HOW_GIF_STEPS = [
  { label: 'Профиль', hint: 'Несколько фраз о себе — без длинной анкеты' },
  { label: 'Связи', hint: 'Приглашаешь только тех, кого знаешь лично' },
  { label: 'Поиск', hint: 'Пишешь первому знакомому на пути в Telegram' },
];

const BASE = [
  { out: true, text: '/start', time: '16:44' },
  { text: WELCOME, time: '16:44' },
];

export const historyWelcome = BASE;

export const historyYouCan = [...BASE, { text: NETWORK_WHY, time: '16:45' }];

export const historyGifBenefits = [...historyYouCan, { animation: 'benefits', time: '16:45' }];

export const historyGifHow = [...historyGifBenefits, { animation: 'how', time: '16:46' }];

/** Обязательный профиль: один свободный текст (D-85, D-86) */
export const ABOUT_PROMPT_LEAD =
  'Давай откроем тебе доступ,\nнапиши, пж, о себе пару предложений';

export const ABOUT_PROMPT_HINT =
  'Чем занимаешься, что хочешь находить через сеть и чем можешь быть полезен знакомым.';

export const ABOUT_GIF_STEP_SEC = 4.5;

/** Примеры разнообразных формулировок «о себе» в гифке */
export const ABOUT_EXAMPLE_TEXTS = [
  'Врач-терапевт, Казань. Ищу коллег для обмена кейсами. Помогу с ориентирами по карьере в медицине.',
  'Студент-дизайнер. Хочу ментора по продуктовому UI. Могу быстро сверстать лендинг.',
  'Склад и логистика в e-commerce. Ищу 3PL и людей из отрасли. Расскажу про процессы и найм.',
  'Фриланс-иллюстратор: настолки и детские книги. Ищу издательства и арт-директоров.',
  'DevOps, Kubernetes. Ищу опыт highload. Могу глянуть infra и CI.',
  'В декрете, раньше маркетинг. Возвращаюсь в SMM. Помогу с текстами для соцсетей.',
];

export const ABOUT_USER_SAMPLE =
  'Продукт в финтехе, бегаю и играю в настолки. Ищу людей с опытом data-driven продуктов. Могу подсказать про запуск фич и исследования.';

export const ABOUT_ACK = 'Гуд!';

export const ABOUT_ACK_MORE =
  'Поправить описание можно в любое время через меню.\n→ Раздел «О себе»\n\nЗагляни туда и расскажи о себе чуть больше как-нибудь — твоя сеть станет полезнее.';

/** Команды в меню бота после онбординга (MVP) */
export const BOT_MENU_COMMANDS = [
  { title: 'О себе', command: '/about_me' },
  { title: 'Мои связи', command: '/connections' },
];

export const historyAboutPrompt = [
  ...historyGifHow,
  { text: ABOUT_PROMPT_LEAD, time: '16:47' },
  { text: ABOUT_PROMPT_HINT, time: '16:47' },
];

export const historyAboutExamples = [
  ...historyAboutPrompt,
  { animation: 'about-examples', time: '16:47' },
];

export const historyAboutReply = [
  ...historyAboutExamples,
  { out: true, text: ABOUT_USER_SAMPLE, time: '16:48' },
  { text: ABOUT_ACK, time: '16:48' },
  { text: ABOUT_ACK_MORE, time: '16:48' },
];

/** Незавершённый онбординг: напоминание после повторного входа */
export const RETURN_ABOUT_NUDGE =
  'Напиши о себе в чат — без этого поиск и участие в сети не откроются.';