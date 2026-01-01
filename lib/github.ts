const GITHUB_API = "https://api.github.com"
const GITHUB_GRAPHQL = "https://api.github.com/graphql"

const headers = (): HeadersInit => {
  const h: HeadersInit = { Accept: "application/vnd.github.v3+json", "User-Agent": "Git-Rank" }
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  return h
}

export async function getContributions(username: string): Promise<number> {
  const token = process.env.GITHUB_TOKEN
  if (!token) return 0

  const query = `query($login: String!) {
    user(login: $login) {
      contributionsCollection { contributionCalendar { totalContributions } }
    }
  }`

  const res = await fetch(GITHUB_GRAPHQL, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { login: username } }),
  })

  if (!res.ok) return 0
  const data = await res.json()
  return data?.data?.user?.contributionsCollection?.contributionCalendar?.totalContributions || 0
}

export async function getUser(username: string) {
  const res = await fetch(`${GITHUB_API}/users/${username}`, { headers: headers() })
  if (!res.ok) return null

  const user = await res.json()
  const contributions = await getContributions(username)

  return {
    rank: 0,
    username: user.login,
    avatarUrl: user.avatar_url,
    profileUrl: user.html_url,
    name: user.name,
    company: user.company,
    location: user.location,
    bio: user.bio,
    publicRepos: user.public_repos,
    followers: user.followers,
    contributions,
  }
}

export async function searchUserByName(query: string) {
  const url = `${GITHUB_API}/search/users?q=${encodeURIComponent(query)}+in:login,name&per_page=10`
  const res = await fetch(url, { headers: headers() })
  if (!res.ok) return []

  const { items = [] } = await res.json()
  const users = await Promise.all(items.map((u: any) => getUser(u.login)))
  return users.filter(Boolean)
}

export async function searchUsers(location: string) {
  const query = location ? `type:user location:"${location}"` : "type:user followers:>=1000"
  const allItems: any[] = []

  // Fetch up to 3 pages (300 users) to include more contributors
  for (let page = 1; page <= 3; page++) {
    const url = `${GITHUB_API}/search/users?q=${encodeURIComponent(query)}&sort=followers&per_page=100&page=${page}`
    const res = await fetch(url, { headers: headers() })
    if (!res.ok) break
    const { items = [] } = await res.json()
    if (items.length === 0) break
    allItems.push(...items)
  }

  const users = await Promise.all(allItems.map((u: any) => getUser(u.login)))
  return users.filter(Boolean)
}
