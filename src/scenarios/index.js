import * as botEntry from '../screens/bot-entry.jsx';
import * as onboardingWelcome from '../screens/onboarding-welcome.jsx';
import * as onboardingGif from '../screens/onboarding-gif.jsx';
import * as onboardingYouCan from '../screens/onboarding-you-can.jsx';
import * as onboardingGifBenefits from '../screens/onboarding-gif-benefits.jsx';
import * as onboardingAbout from '../screens/onboarding-about.jsx';
import * as onboardingAboutExamples from '../screens/onboarding-about-examples.jsx';
import * as onboardingAboutReply from '../screens/onboarding-about-reply.jsx';
import * as onboardingReady from '../screens/onboarding-ready.jsx';
import * as inviteShare from '../screens/invite-share.jsx';
import * as inviteWaiting from '../screens/invite-waiting.jsx';
import * as inviteAccepted from '../screens/invite-accepted.jsx';
import * as inviteArrivalOpen from '../screens/invite-arrival-open.jsx';
import * as inviteArrivalOnboarding from '../screens/invite-arrival-onboarding.jsx';
import * as inviteArrivalAccept from '../screens/invite-arrival-accept.jsx';
import * as inviteArrivalDone from '../screens/invite-arrival-done.jsx';

import * as searchReady from '../screens/search-ready.jsx';
import * as searchQuery from '../screens/search-query.jsx';
import * as searchResults from '../screens/search-results.jsx';
import * as searchTelegram from '../screens/search-telegram.jsx';
import * as searchRefineAsk from '../screens/search-refine-ask.jsx';
import * as searchRefineResults from '../screens/search-refine-results.jsx';

import * as searchFailEmpty from '../screens/search-fail-empty.jsx';
import * as searchFailNone from '../screens/search-fail-none.jsx';
import * as searchFailOfftopic from '../screens/search-fail-offtopic.jsx';
import * as searchFailError from '../screens/search-fail-error.jsx';
import * as searchFailPath from '../screens/search-fail-path.jsx';
import * as searchDeferredRetry from '../screens/search-deferred-retry.jsx';

import * as connectionsList from '../screens/connections-list.jsx';
import * as connectionsPerson from '../screens/connections-person.jsx';
import * as connectionsRemove from '../screens/connections-remove.jsx';
import * as connectionsBlock from '../screens/connections-block.jsx';
import * as connectionsInvites from '../screens/connections-invites.jsx';

import * as externalChoice from '../screens/external-choice.jsx';
import * as externalName from '../screens/external-name.jsx';
import * as externalPreview from '../screens/external-preview.jsx';
import * as externalDone from '../screens/external-done.jsx';

import * as aboutOverview from '../screens/about-overview.jsx';
import * as aboutTraits from '../screens/about-traits.jsx';
import * as aboutInterview from '../screens/about-interview.jsx';
import * as aboutInterviewDone from '../screens/about-interview-done.jsx';

import * as suggestPrompt from '../screens/suggest-prompt.jsx';
import * as suggestSent from '../screens/suggest-sent.jsx';
import * as suggestInbox from '../screens/suggest-inbox.jsx';
import * as suggestAccepted from '../screens/suggest-accepted.jsx';

import * as activeRequestPreview from '../screens/active-request-preview.jsx';
import * as activeRequestSent from '../screens/active-request-sent.jsx';
import * as activeRequestOleg from '../screens/active-request-oleg.jsx';
import * as activeRequestForward from '../screens/active-request-forward.jsx';
import * as activeRequestForwardInbox from '../screens/active-request-forward-inbox.jsx';

import * as edgeReturn from '../screens/edge-return.jsx';
import * as edgeInviteDead from '../screens/edge-invite-dead.jsx';
import * as edgeOwnInvite from '../screens/edge-own-invite.jsx';
import * as edgeAlreadyConnected from '../screens/edge-already-connected.jsx';
import * as edgeExistingInvite from '../screens/edge-existing-invite.jsx';
import * as edgeDeleteAccount from '../screens/edge-delete-account.jsx';

export const scenarios = [
  {
    id: 'first-visit',
    title: 'Первый запуск. Самостоятельно нашёл бота',
    screens: [
      botEntry,
      onboardingWelcome,
      onboardingYouCan,
      onboardingGifBenefits,
      onboardingGif,
      onboardingAbout,
      onboardingAboutExamples,
      onboardingAboutReply,
      onboardingReady,
    ],
  },
  {
    id: 'invite-arrival',
    title: 'Первый запуск. Пришёл по инвайту',
    screens: [
      inviteArrivalOpen,
      inviteArrivalOnboarding,
      inviteArrivalAccept,
      inviteArrivalDone,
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
    screens: [searchReady, searchQuery, searchResults, searchTelegram],
  },
  {
    id: 'search-refine',
    title: 'Уточнение запроса',
    screens: [searchRefineAsk, searchRefineResults],
  },
  {
    id: 'search-fail',
    title: 'Поиск не помог',
    screens: [
      searchFailEmpty,
      searchDeferredRetry,
      searchFailNone,
      searchFailOfftopic,
      searchFailError,
      searchFailPath,
    ],
  },
  {
    id: 'connections',
    title: 'Мои связи',
    screens: [
      connectionsList,
      connectionsPerson,
      connectionsRemove,
      connectionsBlock,
      connectionsInvites,
    ],
  },
  {
    id: 'external-person',
    title: 'Знакомый без аккаунта',
    screens: [externalChoice, externalName, externalPreview, externalDone],
  },
  {
    id: 'about-me',
    title: 'О себе',
    screens: [aboutOverview, aboutTraits, aboutInterview, aboutInterviewDone],
  },
  {
    id: 'profile-suggest',
    title: 'Дополнить знакомого',
    screens: [suggestPrompt, suggestSent, suggestInbox, suggestAccepted],
  },
  {
    id: 'active-request',
    title: 'Спросить знакомых',
    screens: [
      activeRequestPreview,
      activeRequestSent,
      activeRequestOleg,
      activeRequestForward,
      activeRequestForwardInbox,
    ],
  },
  {
    id: 'edge-cases',
    title: 'Краевые случаи',
    screens: [
      edgeReturn,
      edgeInviteDead,
      edgeOwnInvite,
      edgeAlreadyConnected,
      edgeExistingInvite,
      edgeDeleteAccount,
    ],
  },
];