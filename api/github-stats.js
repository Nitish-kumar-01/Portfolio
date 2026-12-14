const GITHUB_USERNAME = 'Nitish-kumar-01';

const FALLBACK_GITHUB = {
  username: GITHUB_USERNAME,
  profileUrl: `https://github.com/${GITHUB_USERNAME}`,
  publicRepos: null,
  followers: null,
  source: 'cached',
  topLanguages: ['JavaScript', 'C++', 'HTML', 'CSS'],
  repos: [
    {
      name: 'ShopForge',
      description:
        'Full-stack MERN e-commerce platform with Razorpay HMAC verification, atomic inventory updates, and RBAC.',
      language: 'JavaScript',
      stars: null,
      forks: null,
      url: `https://github.com/${GITHUB_USERNAME}`,
    },
    {
      name: 'ChatVista',
      description:
        'Real-time 1:1 & group chat application powered by Socket.IO rooms, MongoDB persistence, and Vercel deployment.',
      language: 'JavaScript',
      stars: null,
      forks: null,
      url: `https://github.com/${GITHUB_USERNAME}`,
    },
    {
      name: 'SchedViz',
      description:
        'C++ OS process scheduling simulator (FCFS, SJF, RR, Priority Aging) with a DP-based multi-core optimizer.',
      language: 'C++',
      stars: null,
      forks: null,
      url: `https://github.com/${GITHUB_USERNAME}`,
    },
  ],
};

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=21600, stale-while-revalidate=43200');
  const username = req.query?.user || GITHUB_USERNAME;

  try {
    const headers = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'nitish-portfolio-app',
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=12`,
        { headers }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error('GitHub API rate-limited or unavailable');
    }

    const user = await userRes.json();
    const reposRaw = await reposRes.json();

    const nonForks = (Array.isArray(reposRaw) ? reposRaw : []).filter((r) => !r.fork);
    const langCounts = {};
    nonForks.forEach((r) => {
      if (r.language) {
        langCounts[r.language] = (langCounts[r.language] || 0) + 1;
      }
    });

    const topLanguages = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lang]) => lang);

    const featuredRepos = nonForks
      .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description || 'Repository by Nitish Kumar.',
        language: r.language || 'Code',
        stars: r.stargazers_count,
        forks: r.forks_count,
        url: r.html_url,
        homepage: r.homepage || null,
        updatedAt: r.pushed_at,
      }));

    return res.status(200).json({
      username: user.login || username,
      profileUrl: user.html_url || `https://github.com/${username}`,
      avatarUrl: user.avatar_url || null,
      publicRepos: user.public_repos ?? nonForks.length,
      followers: user.followers ?? 0,
      topLanguages: topLanguages.length ? topLanguages : FALLBACK_GITHUB.topLanguages,
      repos: featuredRepos.length ? featuredRepos : FALLBACK_GITHUB.repos,
      source: 'live',
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return res.status(200).json({
      ...FALLBACK_GITHUB,
      updatedAt: new Date().toISOString(),
    });
  }
}
