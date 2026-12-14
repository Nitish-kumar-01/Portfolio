import { readFileSync } from 'node:fs';

const portfolio = JSON.parse(
  readFileSync(new URL('../src/data/portfolio.json', import.meta.url), 'utf8')
);

const FALLBACK_PLATFORMS = portfolio.competitiveProgramming.platforms;

async function fetchCodeforces(handle) {
  if (!handle) return null;
  const [infoRes, ratingRes] = await Promise.all([
    fetch(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`),
    fetch(`https://codeforces.com/api/user.rating?handle=${encodeURIComponent(handle)}`),
  ]);

  if (!infoRes.ok) throw new Error('Codeforces API error');
  const infoJson = await infoRes.json();
  if (infoJson.status !== 'OK' || !infoJson.result?.[0]) {
    throw new Error('Codeforces user not found');
  }

  const user = infoJson.result[0];
  let history = [];
  if (ratingRes.ok) {
    const ratingJson = await ratingRes.json();
    if (ratingJson.status === 'OK' && Array.isArray(ratingJson.result)) {
      history = ratingJson.result.slice(-8).map((item) => item.newRating);
    }
  }

  return {
    handle,
    currentRating: user.rating ?? null,
    maxRating: user.maxRating ?? null,
    rank: user.rank ?? null,
    contestCount: history.length ? undefined : null,
    history,
  };
}

async function fetchLeetCode(handle) {
  if (!handle) return null;
  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
      userContestRanking(username: $username) {
        rating
        attendedContestsCount
        globalRanking
      }
      userContestRankingHistory(username: $username) {
        attended
        rating
      }
    }
  `;

  const res = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { username: handle } }),
  });

  if (!res.ok) throw new Error('LeetCode API error');
  const json = await res.json();
  const data = json.data;
  if (!data?.matchedUser) throw new Error('LeetCode user not found');

  const allSolved =
    data.matchedUser.submitStatsGlobal?.acSubmissionNum?.find((x) => x.difficulty === 'All')
      ?.count ?? null;

  const history = (data.userContestRankingHistory || [])
    .filter((item) => item.attended)
    .slice(-8)
    .map((item) => Math.round(item.rating));

  return {
    handle,
    currentRating: data.userContestRanking?.rating
      ? Math.round(data.userContestRanking.rating)
      : null,
    solvedCount: allSolved,
    contestCount: data.userContestRanking?.attendedContestsCount ?? null,
    history,
  };
}

export default async function handler(req, res) {
  // Edge cache for 6 hours, stale-while-revalidate for 12 hours
  res.setHeader('Cache-Control', 's-maxage=21600, stale-while-revalidate=43200');

  const cfHandle =
    req.query?.cf || FALLBACK_PLATFORMS.find((p) => p.id === 'codeforces')?.handle || null;
  const lcHandle =
    req.query?.lc || FALLBACK_PLATFORMS.find((p) => p.id === 'leetcode')?.handle || null;
  const ccHandle =
    req.query?.cc || FALLBACK_PLATFORMS.find((p) => p.id === 'codechef')?.handle || null;

  const [cfLive, lcLive] = await Promise.allSettled([
    fetchCodeforces(cfHandle),
    fetchLeetCode(lcHandle),
  ]);

  const platforms = FALLBACK_PLATFORMS.map((base) => {
    if (base.id === 'codeforces' && cfLive.status === 'fulfilled' && cfLive.value) {
      return {
        ...base,
        handle: cfLive.value.handle,
        profileUrl: `https://codeforces.com/profile/${cfLive.value.handle}`,
        currentRating: cfLive.value.currentRating ?? base.maxRating,
        maxRating: Math.max(base.maxRating, cfLive.value.maxRating ?? 0),
        history: cfLive.value.history?.length ? cfLive.value.history : undefined,
        source: 'live',
      };
    }

    if (base.id === 'leetcode' && lcLive.status === 'fulfilled' && lcLive.value) {
      return {
        ...base,
        handle: lcLive.value.handle,
        profileUrl: `https://leetcode.com/u/${lcLive.value.handle}/`,
        currentRating: lcLive.value.currentRating ?? base.maxRating,
        solvedCount: lcLive.value.solvedCount,
        contestCount: lcLive.value.contestCount,
        history: lcLive.value.history?.length ? lcLive.value.history : undefined,
        source: 'live',
      };
    }

    if (base.id === 'codechef' && ccHandle) {
      return {
        ...base,
        handle: ccHandle,
        profileUrl: `https://www.codechef.com/users/${ccHandle}`,
        source: 'cached',
      };
    }

    return {
      ...base,
      source: 'cached',
    };
  });

  return res.status(200).json({
    updatedAt: new Date().toISOString(),
    platforms,
  });
}
