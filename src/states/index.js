/**
 * Register mock states here (order = prev/next navigation).
 * To add a state: create `src/states/<id>.jsx` exporting `meta` + `Screen`, then import below.
 */
import * as onboardingAbout from './onboarding-about.jsx';
import * as homeSearch from './home-search.jsx';
import * as graphEmpty from './graph-empty.jsx';
import * as searchQuery from './search-query.jsx';
import * as searchResults from './search-results.jsx';
import * as personCompact from './person-compact.jsx';
import * as inviteStart from './invite-start.jsx';
import * as activeRequestTeaser from './active-request-teaser.jsx';

export const states = [
  onboardingAbout,
  homeSearch,
  graphEmpty,
  searchQuery,
  searchResults,
  personCompact,
  inviteStart,
  activeRequestTeaser,
];

/** Group by scenario label for sidebar */
export function groupByScenario(list) {
  const map = new Map();
  for (const mod of list) {
    const key = mod.meta.scenario;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(mod);
  }
  return [...map.entries()];
}