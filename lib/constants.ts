import type { SortOption } from "./types"

export const PER_PAGE = 10

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "followers", label: "Followers" },
  { value: "repos", label: "Repositories" },
  { value: "contributions", label: "Contributions" },
]
