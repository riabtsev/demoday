/** Сквозной мок: ветка «пригласить» → ветка «пришёл по ссылке» */
/** Латиница, 5–32 символа; не начинается с цифры (требование @BotFather) */
export const STORY_BOT_USERNAME = 'graph64search_bot';

/** Ссылка, по которой зарегистрировалась Марина (уже использована) */
export const STORY_INVITE_TOKEN = 'inv_x7k2m9';

/** Активная ссылка в «Приглашения» */
export const STORY_INVITE_ACTIVE = 'inv_a3f8p1';

/** Ссылка Марины к Никите — «уже знакомы» */
export const STORY_INVITE_FROM_MARINA = 'inv_m4rk9n';

export const STORY_INVITER = '@nikita_l';
export const STORY_INVITEE = '@marina_pet';

export const inviteLink = (token) => `t.me/${STORY_BOT_USERNAME}?start=${token}`;

export const STORY_INVITE_LINK = inviteLink(STORY_INVITE_TOKEN);
export const STORY_INVITE_LINK_ACTIVE = inviteLink(STORY_INVITE_ACTIVE);
export const STORY_INVITE_LINK_MARINA = inviteLink(STORY_INVITE_FROM_MARINA);

/** Хронология мока (один день) */
export const T = {
  nikitaStart: '16:44',
  nikitaBenefits: '16:45',
  nikitaHow: '16:45',
  nikitaName: '16:46',
  nikitaAbout: '16:47',
  nikitaDone: '16:48',
  nikitaInvite: '16:49',
  emptySearch: '16:51',
  emptySearchSave: '16:52',
  marinaStart: '16:52',
  marinaDone: '16:58',
  marinaAccept: '17:00',
  inviteAccepted: '17:18',
  search: '18:05',
  edgeReturn: '16:47',
};