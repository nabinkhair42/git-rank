"use client"

import { useEffect, useState, useCallback } from "react"
import type { Committer, SortOption } from "@/lib/types"
import { PER_PAGE } from "@/lib/constants"
import { fetchCommitters, searchUser } from "@/lib/api"

interface UseCommittersReturn {
  committers: Committer[]
  loading: boolean
  currentPage: number
  totalPages: number
  totalCount: number
  sortBy: SortOption
  country: string
  searchResults: Committer[]
  searchLoading: boolean
  setCurrentPage: (page: number) => void
  setSortBy: (sort: SortOption) => void
  setCountry: (country: string) => void
  searchForUser: (username: string) => Promise<void>
  clearSearch: () => void
}

export function useCommitters(): UseCommittersReturn {
  const [committers, setCommitters] = useState<Committer[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [sortBy, setSortBy] = useState<SortOption>("followers")
  const [country, setCountry] = useState("")
  const [searchResults, setSearchResults] = useState<Committer[]>([])
  const [searchLoading, setSearchLoading] = useState(false)

  const loadCommitters = useCallback(
    async (page: number, sort: SortOption, countryName: string) => {
      setLoading(true)
      try {
        const data = await fetchCommitters(page, PER_PAGE, sort, countryName)
        setCommitters(data.committers)
        setTotalPages(data.totalPages)
        setTotalCount(data.totalCount)
      } catch (error) {
        console.error("Error fetching committers:", error)
      } finally {
        setLoading(false)
      }
    },
    []
  )

  useEffect(() => {
    if (searchResults.length === 0) {
      loadCommitters(currentPage, sortBy, country)
    }
  }, [currentPage, sortBy, country, loadCommitters, searchResults.length])

  const handleSetCurrentPage = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSetSortBy = (sort: SortOption) => {
    setSortBy(sort)
    setCurrentPage(1)
    setSearchResults([])
  }

  const handleSetCountry = (countryName: string) => {
    setCountry(countryName)
    setCurrentPage(1)
    setSearchResults([])
  }

  const searchForUser = async (username: string) => {
    if (!username.trim()) return

    setSearchLoading(true)
    try {
      const users = await searchUser(username.trim())
      setSearchResults(users)
    } catch (error) {
      console.error("Error searching user:", error)
      setSearchResults([])
    } finally {
      setSearchLoading(false)
    }
  }

  const clearSearch = () => {
    setSearchResults([])
  }

  return {
    committers,
    loading,
    currentPage,
    totalPages,
    totalCount,
    sortBy,
    country,
    searchResults,
    searchLoading,
    setCurrentPage: handleSetCurrentPage,
    setSortBy: handleSetSortBy,
    setCountry: handleSetCountry,
    searchForUser,
    clearSearch,
  }
}
