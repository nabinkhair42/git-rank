"use client"

import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { SortOption } from "@/lib/types"
import { Users, GitFork, GitCommitHorizontal } from "lucide-react"

const SORT_OPTIONS: { value: SortOption; label: string; icon: React.ReactNode }[] = [
  {
    value: "followers",
    label: "Followers",
    icon: <Users className="h-4 w-4" />,
  },
  {
    value: "repos",
    label: "Repositories",
    icon: <GitFork className="h-4 w-4" />,
  },
  {
    value: "contributions",
    label: "Contributions",
    icon: <GitCommitHorizontal className="h-4 w-4" />,
  },
]

interface SortFilterProps {
  value: SortOption
  onChange: (value: SortOption) => void
}

export function SortFilter({ value, onChange }: SortFilterProps) {
  return (
    <ButtonGroup>
      {SORT_OPTIONS.map((option) => (
        <Tooltip key={option.value}>
          <TooltipTrigger asChild>
            <Button
              variant={value === option.value ? "default" : "outline"}
              size="icon"
              onClick={() => onChange(option.value)}
              aria-label={option.label}
            >
              {option.icon}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{option.label}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </ButtonGroup>
  )
}
