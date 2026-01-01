import type { Committer, CommittersResponse, SortOption } from "./types"

export async function fetchCommitters(
  page: number,
  perPage: number,
  sort: SortOption,
  country?: string
): Promise<CommittersResponse> {
  const params = new URLSearchParams({
    page: page.toString(),
    per_page: perPage.toString(),
    sort,
  })

  if (country) {
    params.set("country", country)
  }

  const response = await fetch(`/api/committers?${params.toString()}`)

  if (!response.ok) {
    throw new Error("Failed to fetch committers")
  }

  return response.json()
}

export async function searchUser(username: string): Promise<Committer[]> {
  const response = await fetch(`/api/user/${encodeURIComponent(username)}`)

  if (!response.ok) {
    return []
  }

  const data = await response.json()
  return data.users || []
}
