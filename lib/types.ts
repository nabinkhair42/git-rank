export interface GitHubUser {
  login: string
  id: number
  avatar_url: string
  html_url: string
  name: string | null
  company: string | null
  blog: string | null
  location: string | null
  bio: string | null
  public_repos: number
  followers: number
  following: number
}

export interface Committer {
  rank: number
  username: string
  avatarUrl: string
  profileUrl: string
  name: string | null
  company: string | null
  location: string | null
  bio: string | null
  publicRepos: number
  followers: number
  contributions: number
}

export interface CommittersResponse {
  committers: Committer[]
  totalCount: number
  page: number
  perPage: number
  totalPages: number
}

export interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export type SortOption = "followers" | "repos" | "contributions"

export interface SortOptionConfig {
  value: SortOption
  label: string
  description: string
}
