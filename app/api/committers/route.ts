import { NextRequest, NextResponse } from "next/server"
import { searchUsers } from "@/lib/github"
import type { SortOption } from "@/lib/types"

const cache = new Map<string, { data: any[]; time: number }>()
const CACHE_TTL = 10 * 60 * 1000

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const page = Math.max(1, parseInt(searchParams.get("page") || "1"))
  const perPage = Math.min(25, Math.max(1, parseInt(searchParams.get("per_page") || "10")))
  const sortBy = (searchParams.get("sort") || "followers") as SortOption
  const location = searchParams.get("country") || ""

  const cacheKey = location || "global"
  let users = cache.get(cacheKey)

  if (!users || Date.now() - users.time > CACHE_TTL) {
    const data = await searchUsers(location)
    users = { data, time: Date.now() }
    cache.set(cacheKey, users)
  }

  const sorted = [...users.data].sort((a, b) => {
    if (sortBy === "contributions") return b.contributions - a.contributions
    if (sortBy === "repos") return b.publicRepos - a.publicRepos
    return b.followers - a.followers
  })

  const ranked = sorted.map((u, i) => ({ ...u, rank: i + 1 }))
  const start = (page - 1) * perPage

  return NextResponse.json({
    committers: ranked.slice(start, start + perPage),
    totalCount: ranked.length,
    page,
    perPage,
    totalPages: Math.ceil(ranked.length / perPage),
  })
}
