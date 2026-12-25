/**
 * Сценарии = вертикальная лента скринов (как storyboard).
 * Добавьте экран в `screens[]` нужного сценария по порядку.
 */
import * as botEntry from '../screens/bot-entry.jsx';
import * as chatStart from '../screens/chat-start.jsx';
import * as onboardingAbout from '../screens/onboarding-about.jsx';
import * as homeSearch from '../screens/home-search.jsx';
import * as graphEmpty from '../screens/graph-empty.jsx';
import * as inviteStart from '../screens/invite-start.jsx';
import * as searchQuery from '../screens/search-query.jsx';
import * as searchResults from '../screens/search-results.jsx';
import * as personCompact from '../screens/person-compact.jsx';
import * as activeRequestTeaser from '../screens/active-request-teaser.jsx';

export const scenarios = [
  {
    id: 'onboarding',
    title: 'Вход и онбординг',
    screens: [botEntry, chatStart, onboardingAbout],
  },
  {
    id: 'navigation',
    title: 'Меню и окружение',
    screens: [homeSearch, graphEmpty, inviteStart],
  },
  {
    id: 'search',
    title: 'Поиск человека',
    screens: [searchQuery, searchResults, personCompact],
  },
  {
    id: 'extras',
    title: 'Прочее',
    screens: [activeRequestTeaser],
  },
];