"use client"

import * as React from "react"
import { Moon, Sun, Star } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { GithubIcon } from "./github-icon"
import { useStarCount } from "@/hooks/use-star-count"
import Link from "next/link"

export function Header() {
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  const starCount = useStarCount("nabinkhair42/git-rank")

  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-muted/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="max-w-5xl mx-auto flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <GithubIcon className="h-5 w-5" />
          <span className="font-medium">Git Rank</span>
        </div>

        <ButtonGroup>
          <Button variant="outline" size="sm" asChild>
            <Link
              href="https://github.com/nabinkhair42/git-rank"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Star className="h-4 w-4" />
              <span>Star</span>
              {starCount !== null && (
                <span className="ml-1 px-1.5 py-0.5 text-xs bg-muted rounded-md tabular-nums">
                  {starCount}
                </span>
              )}
            </Link>
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            disabled={!mounted}
          >
            {mounted && resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>
        </ButtonGroup>
      </div>
    </header>
  )
}
