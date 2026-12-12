/**
 * Vercel Serverless Function: /api/pinned-repos
 * Fetches pinned repositories for GitHub user `apathete-str` via GraphQL API
 * when GITHUB_TOKEN is available, and gracefully falls back to the public
 * GitHub REST API otherwise.
 */

const GITHUB_USERNAME = 'apathete-str';
const GRAPHQL_ENDPOINT = 'https://api.github.com/graphql';
const REST_ENDPOINT = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=10`;

const LANGUAGE_COLORS = {
  'C': '#555555',
  'C++': '#f34b7d',
  'C#': '#178600',
  'CSS': '#563d7c',
  'Dart': '#00B4AB',
  'Go': '#00ADD8',
  'HTML': '#e34c26',
  'Java': '#b07219',
  'JavaScript': '#f1e05a',
  'Jupyter Notebook': '#DA5B0B',
  'Kotlin': '#A97BFF',
  'Lua': '#000080',
  'PHP': '#4F5D95',
  'Python': '#3572A5',
  'Ruby': '#701516',
  'Rust': '#dea584',
  'SCSS': '#c6538c',
  'Shell': '#89e051',
  'Swift': '#F05138',
  'TypeScript': '#3178c6',
  'Vue': '#41b883',
};

const PINNED_QUERY = `
  query PinnedRepos($login: String!) {
    user(login: $login) {
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes {
          ... on Repository {
            name
            description
            url
            homepageUrl
            stargazerCount
            forkCount
            primaryLanguage {
              name
              color
            }
            repositoryTopics(first: 4) {
              nodes {
                topic {
                  name
                }
              }
            }
            updatedAt
          }
        }
      }
    }
  }
`;

function normalizeGraphQLRepo(node) {
  return {
    name: node.name,
    description: node.description || null,
    url: node.url,
    homepageUrl: node.homepageUrl && node.homepageUrl.trim() ? node.homepageUrl.trim() : null,
    stargazerCount: typeof node.stargazerCount === 'number' ? node.stargazerCount : 0,
    forkCount: typeof node.forkCount === 'number' ? node.forkCount : 0,
    primaryLanguage: node.primaryLanguage
      ? {
          name: node.primaryLanguage.name,
          color: node.primaryLanguage.color || LANGUAGE_COLORS[node.primaryLanguage.name] || '#30302d',
        }
      : null,
    topics: Array.isArray(node.repositoryTopics?.nodes)
      ? node.repositoryTopics.nodes.map((t) => t?.topic?.name).filter(Boolean)
      : [],
    updatedAt: node.updatedAt || null,
  };
}

function normalizeRestRepo(repo) {
  return {
    name: repo.name,
    description: repo.description || null,
    url: repo.html_url,
    homepageUrl: repo.homepage && repo.homepage.trim() ? repo.homepage.trim() : null,
    stargazerCount: typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0,
    forkCount: typeof repo.forks_count === 'number' ? repo.forks_count : 0,
    primaryLanguage: repo.language
      ? {
          name: repo.language,
          color: LANGUAGE_COLORS[repo.language] || '#30302d',
        }
      : null,
    topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 4) : [],
    updatedAt: repo.pushed_at || repo.updated_at || null,
  };
}

async function fetchViaGraphQL(token) {
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'apathete-str-portfolio',
    },
    body: JSON.stringify({
      query: PINNED_QUERY,
      variables: { login: GITHUB_USERNAME },
    }),
  });

  if (!response.ok) {
    throw new Error(`GraphQL HTTP ${response.status}`);
  }

  const payload = await response.json();
  if (payload.errors && payload.errors.length > 0) {
    throw new Error(payload.errors.map((e) => e.message).join('; '));
  }

  const nodes = payload?.data?.user?.pinnedItems?.nodes;
  if (!Array.isArray(nodes) || nodes.length === 0) {
    throw new Error('No pinned repositories returned from GraphQL');
  }

  return nodes.filter(Boolean).map(normalizeGraphQLRepo);
}

async function fetchViaRestFallback() {
  const response = await fetch(REST_ENDPOINT, {
    headers: {
      'Accept': 'application/vnd.github+json',
      'User-Agent': 'apathete-str-portfolio',
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub REST HTTP ${response.status}`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Invalid REST response shape');
  }

  return data
    .filter((repo) => !repo.fork && repo.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase())
    .slice(0, 6)
    .map(normalizeRestRepo);
}

module.exports = async function handler(req, res) {
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  const token = process.env.GITHUB_TOKEN;

  if (token) {
    try {
      const repos = await fetchViaGraphQL(token);
      return res.status(200).json({
        source: 'graphql',
        username: GITHUB_USERNAME,
        repos,
      });
    } catch (err) {
      console.warn('[pinned-repos] GraphQL failed, falling back to REST:', err.message);
    }
  }

  try {
    const repos = await fetchViaRestFallback();
    return res.status(200).json({
      source: 'rest-fallback',
      username: GITHUB_USERNAME,
      repos,
    });
  } catch (err) {
    console.error('[pinned-repos] REST fallback failed:', err.message);
    return res.status(502).json({
      error: 'Unable to fetch repositories from GitHub',
      repos: [],
    });
  }
};
