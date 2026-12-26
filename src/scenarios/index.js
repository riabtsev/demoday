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
];