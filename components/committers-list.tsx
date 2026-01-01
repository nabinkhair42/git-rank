"use client"

import { useState, useEffect } from "react"
import { CommittersTable } from "./committers-table"
import { CommittersTableSkeleton } from "./committers-table-skeleton"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupButton,
} from "@/components/ui/input-group"
import { SortFilter } from "./sort-filter"
import { CountryFilter } from "./country-filter"
import { GithubIcon } from "./github-icon"
import { X, Loader2 } from "lucide-react"
import { useCommitters } from "@/hooks/use-committers"
import { PER_PAGE } from "@/lib/constants"
import { getPageNumbers } from "@/lib/pagination"

export function CommittersList() {
  const {
    committers,
    loading,
    currentPage,
    totalPages,
    sortBy,
    country,
    searchResults,
    searchLoading,
    setCurrentPage,
    setSortBy,
    setCountry,
    searchForUser,
    clearSearch,
  } = useCommitters()

  const [username, setUsername] = useState("")

  const handleUsernameSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && username.trim()) {
      searchForUser(username.trim())
    }
  }

  const handleClearSearch = () => {
    setUsername("")
    clearSearch()
  }

  const displayCommitters = searchResults.length > 0 ? searchResults : committers
  const isLoading = loading || searchLoading
  const hasSearchResults = searchResults.length > 0

  return (
    <div className="space-y-4">
      {/* Filter Bar */}
      <div className="flex flex-col gap-3">
        {/* Search Row */}
        <InputGroup className="w-full">
          <InputGroupAddon>
            {searchLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <GithubIcon className="h-4 w-4" />
            )}
          </InputGroupAddon>
          <InputGroupInput
            placeholder="Search GitHub username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleUsernameSearch}
          />
          {(username || hasSearchResults) && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                size="icon-xs"
                variant="ghost"
                onClick={handleClearSearch}
              >
                <X className="h-3 w-3" />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>

        {/* Filters Row */}
        <div className="flex items-center justify-between gap-3">
          <CountryFilter value={country} onChange={setCountry} />
          <SortFilter value={sortBy} onChange={setSortBy} />
        </div>
      </div>

      {/* Search Result Banner */}
      {hasSearchResults && (
        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border text-sm">
          <span>
            Found <strong>{searchResults.length}</strong> result{searchResults.length !== 1 ? "s" : ""} for <strong>&quot;{username}&quot;</strong>
          </span>
          <button
            onClick={handleClearSearch}
            className="text-muted-foreground hover:text-foreground transition-colors text-xs"
          >
            Clear
          </button>
        </div>
      )}

      {/* Committers Table */}
      {isLoading ? (
        <CommittersTableSkeleton count={searchLoading ? 3 : PER_PAGE} />
      ) : displayCommitters.length > 0 ? (
        <CommittersTable committers={displayCommitters} />
      ) : (
        <div className="text-center py-12 rounded-lg border bg-card">
          <p className="text-muted-foreground">
            {username ? "User not found." : "No developers found."}
          </p>
        </div>
      )}

      {/* Pagination */}
      {!hasSearchResults && totalPages > 1 && !loading && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  if (currentPage > 1) setCurrentPage(currentPage - 1)
                }}
                className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>

            {getPageNumbers(currentPage, totalPages).map((page, index) =>
              page === "ellipsis" ? (
                <PaginationItem key={`ellipsis-${index}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={page}>
                  <PaginationLink
                    href="#"
                    isActive={currentPage === page}
                    onClick={(e) => {
                      e.preventDefault()
                      setCurrentPage(page)
                    }}
                    className="cursor-pointer"
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              )
            )}

            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  if (currentPage < totalPages) setCurrentPage(currentPage + 1)
                }}
                className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  )
}
