import * as botEntry from '../screens/bot-entry.jsx';
import * as onboardingWelcome from '../screens/onboarding-welcome.jsx';
import * as onboardingGifBenefits from '../screens/onboarding-gif-benefits.jsx';
import * as onboardingGif from '../screens/onboarding-gif.jsx';
import * as onboardingDisplayName from '../screens/onboarding-display-name.jsx';
import * as onboardingDisplayNameDone from '../screens/onboarding-display-name-done.jsx';
import * as onboardingDisplayNameEdit from '../screens/onboarding-display-name-edit.jsx';
import * as onboardingAbout from '../screens/onboarding-about.jsx';
import * as onboardingAboutTooShort from '../screens/onboarding-about-too-short.jsx';
import * as onboardingAboutReply from '../screens/onboarding-about-reply.jsx';
import * as onboardingReady from '../screens/onboarding-ready.jsx';

import * as inviteShare from '../screens/invite-share.jsx';
import * as inviteWaiting from '../screens/invite-waiting.jsx';
import * as inviteAccepted from '../screens/invite-accepted.jsx';
import * as inviteArrivalOpen from '../screens/invite-arrival-open.jsx';
import * as inviteArrivalOnboarding from '../screens/invite-arrival-onboarding.jsx';
import * as inviteArrivalAccept from '../screens/invite-arrival-accept.jsx';
import * as inviteArrivalDecline from '../screens/invite-arrival-decline.jsx';
import * as inviteArrivalDone from '../screens/invite-arrival-done.jsx';
import * as inviteArrivalRace from '../screens/invite-arrival-race.jsx';

import * as searchReady from '../screens/search-ready.jsx';
import * as searchQuery from '../screens/search-query.jsx';
import * as searchResultDima from '../screens/search-result-dima.jsx';
import * as searchResultExternal from '../screens/search-result-external.jsx';
import * as searchResultMarina from '../screens/search-result-marina.jsx';
import * as searchResultFooter from '../screens/search-result-footer.jsx';
import * as searchResultNotFit from '../screens/search-result-not-fit.jsx';
import * as searchResultMore from '../screens/search-result-more.jsx';
import * as searchTelegramReason from '../screens/search-telegram-reason.jsx';
import * as searchTelegram from '../screens/search-telegram.jsx';
import * as searchTelegramFallback from '../screens/search-telegram-fallback.jsx';
import * as searchTelegramLong from '../screens/search-telegram-long.jsx';
import * as searchTelegramMarina from '../screens/search-telegram-marina.jsx';
import * as searchFeedback from '../screens/search-feedback.jsx';
import * as searchSmallNetwork from '../screens/search-small-network.jsx';
import * as searchRefineAsk from '../screens/search-refine-ask.jsx';
import * as searchRefineUser from '../screens/search-refine-user.jsx';
import * as searchRefineResults from '../screens/search-refine-results.jsx';
import * as searchRefineEmpty from '../screens/search-refine-empty.jsx';

import * as searchFailEmpty from '../screens/search-fail-empty.jsx';
import * as searchDeferredRetry from '../screens/search-deferred-retry.jsx';
import * as searchFailNone from '../screens/search-fail-none.jsx';
import * as searchFailOfftopic from '../screens/search-fail-offtopic.jsx';
import * as searchFailBmw from '../screens/search-fail-bmw.jsx';
import * as searchFailError from '../screens/search-fail-error.jsx';
import * as searchFailPath from '../screens/search-fail-path.jsx';

import * as connectionsList from '../screens/connections-list.jsx';
import * as connectionsPerson from '../screens/connections-person.jsx';
import * as connectionsRemove from '../screens/connections-remove.jsx';
import * as connectionsBlock from '../screens/connections-block.jsx';
import * as connectionsInvites from '../screens/connections-invites.jsx';
import * as connectionsBlocked from '../screens/connections-blocked.jsx';
import * as connectionsUnblock from '../screens/connections-unblock.jsx';
import * as connectionsRevoke from '../screens/connections-revoke.jsx';
import * as connectionsRevokeDone from '../screens/connections-revoke-done.jsx';
import * as connectionsRemoveDone from '../screens/connections-remove-done.jsx';
import * as connectionsBlockDone from '../screens/connections-block-done.jsx';
import * as edgeReport from '../screens/edge-report.jsx';

import * as externalChoice from '../screens/external-choice.jsx';
import * as externalConsent from '../screens/external-consent.jsx';
import * as externalName from '../screens/external-name.jsx';
import * as externalDescribe from '../screens/external-describe.jsx';
import * as externalPreviewWarn from '../screens/external-preview-warn.jsx';
import * as externalPreview from '../screens/external-preview.jsx';
import * as externalDone from '../screens/external-done.jsx';
import * as externalList from '../screens/external-list.jsx';
import * as externalCard from '../screens/external-card.jsx';

import * as aboutOverview from '../screens/about-overview.jsx';
import * as aboutSettings from '../screens/about-settings.jsx';
import * as aboutEditText from '../screens/about-edit-text.jsx';
import * as aboutTraits from '../screens/about-traits.jsx';
import * as aboutTraitEdit from '../screens/about-trait-edit.jsx';
import * as aboutInterview from '../screens/about-interview.jsx';
import * as aboutInterviewDone from '../screens/about-interview-done.jsx';
import * as aboutChangeName from '../screens/about-change-name.jsx';
import * as aboutClearHistory from '../screens/about-clear-history.jsx';
import * as aboutOptOutActive from '../screens/about-opt-out-active.jsx';
import * as aboutTraitAdd from '../screens/about-trait-add.jsx';

import * as suggestPrompt from '../screens/suggest-prompt.jsx';
import * as suggestSent from '../screens/suggest-sent.jsx';
import * as suggestInbox from '../screens/suggest-inbox.jsx';
import * as suggestInboxEdit from '../screens/suggest-inbox-edit.jsx';
import * as suggestDeclined from '../screens/suggest-declined.jsx';
import * as suggestAccepted from '../screens/suggest-accepted.jsx';

import * as activeRequestPreview from '../screens/active-request-preview.jsx';
import * as activeRequestSelect from '../screens/active-request-select.jsx';
import * as activeRequestEdit from '../screens/active-request-edit.jsx';
import * as activeRequestSent from '../screens/active-request-sent.jsx';
import * as activeRequestOleg from '../screens/active-request-oleg.jsx';
import * as activeRequestOlegHelp from '../screens/active-request-oleg-help.jsx';
import * as activeRequestNikitaMatch from '../screens/active-request-nikita-match.jsx';
import * as activeRequestForward from '../screens/active-request-forward.jsx';
import * as activeRequestForwardInbox from '../screens/active-request-forward-inbox.jsx';
import * as activeRequestFound from '../screens/active-request-found.jsx';

import * as edgeReturn from '../screens/edge-return.jsx';
import * as edgeInviteDead from '../screens/edge-invite-dead.jsx';
import * as edgeInviteDeadStart from '../screens/edge-invite-dead-start.jsx';
import * as edgeOwnInvite from '../screens/edge-own-invite.jsx';
import * as edgeAlreadyConnected from '../screens/edge-already-connected.jsx';
import * as edgeExistingInvite from '../screens/edge-existing-invite.jsx';
import * as edgeDeleteAccount from '../screens/edge-delete-account.jsx';
import * as edgeDeleteDone from '../screens/edge-delete-done.jsx';
import * as edgeRepeatStart from '../screens/edge-repeat-start.jsx';
import * as edgeNonText from '../screens/edge-non-text.jsx';
import * as edgeHelp from '../screens/edge-help.jsx';
import * as edgeSettingsCmd from '../screens/edge-settings-cmd.jsx';
import * as edgeSearchWhileAsking from '../screens/edge-search-while-asking.jsx';
import * as edgeStaleButton from '../screens/edge-stale-button.jsx';

export const scenarios = [
  {
    id: 'first-visit',
    title: 'Первый запуск. Самостоятельно нашёл бота',
    screens: [
      botEntry,
      onboardingWelcome,
      onboardingGifBenefits,
      onboardingGif,
      onboardingDisplayName,
      onboardingDisplayNameDone,
      onboardingDisplayNameEdit,
      onboardingAbout,
      onboardingAboutTooShort,
      onboardingAboutReply,
      onboardingReady,
    ],
  },
  {
    id: 'invite-arrival',
    title: 'Первый запуск. Пришёл по ссылке',
    screens: [
      inviteArrivalOpen,
      inviteArrivalOnboarding,
      inviteArrivalAccept,
      inviteArrivalDecline,
      inviteArrivalDone,
      inviteArrivalRace,
    ],
  },
  {
    id: 'add-acquaintances',
    title: 'После онбординга: пригласить знакомого',
    screens: [inviteShare, inviteWaiting, inviteAccepted],
  },
  {
    id: 'search-first',
    title: 'Первый поиск',
    screens: [
      searchReady,
      searchQuery,
      searchResultDima,
      searchResultExternal,
      searchResultMarina,
      searchResultFooter,
      searchResultNotFit,
      searchResultMore,
      searchTelegramReason,
      searchTelegram,
      searchTelegramLong,
      searchTelegramMarina,
      searchTelegramFallback,
      searchFeedback,
    ],
  },
  {
    id: 'search-refine',
    title: 'Уточнение запроса',
    screens: [searchRefineAsk, searchRefineUser, searchRefineResults, searchRefineEmpty],
  },
  {
    id: 'search-fail',
    title: 'Поиск не помог',
    screens: [
      searchFailEmpty,
      searchDeferredRetry,
      searchFailNone,
      searchFailOfftopic,
      searchFailBmw,
      searchFailError,
      searchFailPath,
      searchSmallNetwork,
    ],
  },
  {
    id: 'connections',
    title: 'Мои знакомые',
    screens: [
      connectionsList,
      connectionsPerson,
      edgeReport,
      connectionsRemove,
      connectionsRemoveDone,
      connectionsBlock,
      connectionsBlockDone,
      connectionsInvites,
      connectionsRevoke,
      connectionsRevokeDone,
      connectionsBlocked,
      connectionsUnblock,
    ],
  },
  {
    id: 'external-person',
    title: 'Знакомый без аккаунта',
    screens: [
      externalChoice,
      externalConsent,
      externalName,
      externalDescribe,
      externalPreviewWarn,
      externalPreview,
      externalDone,
      externalList,
      externalCard,
    ],
  },
  {
    id: 'about-me',
    title: 'О себе',
    screens: [
      aboutOverview,
      aboutSettings,
      aboutEditText,
      aboutTraits,
      aboutTraitEdit,
      aboutTraitAdd,
      aboutChangeName,
      aboutClearHistory,
      aboutOptOutActive,
      aboutInterview,
      aboutInterviewDone,
    ],
  },
  {
    id: 'profile-suggest',
    title: 'Дополнить знакомого',
    screens: [
      suggestPrompt,
      suggestSent,
      suggestInbox,
      suggestInboxEdit,
      suggestDeclined,
      suggestAccepted,
    ],
  },
  {
    id: 'active-request',
    title: 'Спросить знакомых',
    screens: [
      activeRequestPreview,
      activeRequestSelect,
      activeRequestEdit,
      activeRequestSent,
      activeRequestOleg,
      activeRequestOlegHelp,
      activeRequestNikitaMatch,
      activeRequestForward,
      activeRequestForwardInbox,
      activeRequestFound,
    ],
  },
  {
    id: 'edge-cases',
    title: 'Краевые случаи',
    screens: [
      edgeReturn,
      edgeInviteDead,
      edgeInviteDeadStart,
      edgeOwnInvite,
      edgeAlreadyConnected,
      edgeExistingInvite,
      edgeRepeatStart,
      edgeNonText,
      edgeHelp,
      edgeSettingsCmd,
      edgeSearchWhileAsking,
      edgeStaleButton,
      edgeDeleteAccount,
      edgeDeleteDone,
    ],
  },
];