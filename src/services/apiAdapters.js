/**
 * Future Backend & External Platform API Integration Adapters.
 *
 * Prototype Note:
 * Currently, Digital Showcase operates purely on client-side mock data and localStorage.
 * Coding platform metrics and GitHub statistics are manually entered by students and
 * transparently tagged with `source: 'self-reported'`.
 *
 * When a backend service is introduced, replace these adapter implementations with
 * authenticated REST/GraphQL calls to `/api/integrations/*` endpoints.
 */

export const PLATFORM_METADATA = {
  leetcode: {
    id: 'leetcode',
    name: 'LeetCode',
    syncMode: 'manual',
    futureEndpoint: '/api/integrations/leetcode/:username',
    badgeLabel: 'Self-Reported • Manual Entry',
  },
  hackerrank: {
    id: 'hackerrank',
    name: 'HackerRank',
    syncMode: 'manual',
    futureEndpoint: '/api/integrations/hackerrank/:username',
    badgeLabel: 'Self-Reported • Manual Entry',
  },
  codechef: {
    id: 'codechef',
    name: 'CodeChef',
    syncMode: 'manual',
    futureEndpoint: '/api/integrations/codechef/:username',
    badgeLabel: 'Self-Reported • Manual Entry',
  },
  codeforces: {
    id: 'codeforces',
    name: 'Codeforces',
    syncMode: 'manual',
    futureEndpoint: '/api/integrations/codeforces/:handle',
    badgeLabel: 'Self-Reported • Manual Entry',
  },
  gfg: {
    id: 'gfg',
    name: 'GeeksforGeeks',
    syncMode: 'manual',
    futureEndpoint: '/api/integrations/gfg/:username',
    badgeLabel: 'Self-Reported • Manual Entry',
  },
  github: {
    id: 'github',
    name: 'GitHub',
    syncMode: 'manual',
    futureEndpoint: '/api/integrations/github/:username',
    badgeLabel: 'Manual Entry • GitHub API Ready',
  },
};

/**
 * Simulated adapter hook for future coding platform verification sync.
 */
export async function previewFuturePlatformSync(platformId, username) {
  return {
    supportedInPrototype: false,
    platformId,
    username,
    message: `Live API sync for ${PLATFORM_METADATA[platformId]?.name || platformId} is stubbed for backend integration (${PLATFORM_METADATA[platformId]?.futureEndpoint}). Use manual edit mode in this frontend prototype.`,
  };
}
