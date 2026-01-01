"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Committer } from "@/lib/types"
import { ExternalLink, MapPin } from "lucide-react"

interface CommittersTableProps {
  committers: Committer[]
}

export function CommittersTable({ committers }: CommittersTableProps) {
  return (
    <div className="rounded-xl border bg-card overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted">
            <TableHead className="w-14 text-center font-semibold sticky left-0 z-10 bg-muted">
              Rank
            </TableHead>
            <TableHead className="font-semibold sticky left-14 z-10 min-w-50 bg-muted">
              Name
            </TableHead>
            <TableHead className="font-semibold hidden sm:table-cell">Location</TableHead>
            <TableHead className="text-right font-semibold">Followers</TableHead>
            <TableHead className="text-right font-semibold">Repos</TableHead>
            <TableHead className="text-right font-semibold">Contributions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {committers.map((committer) => (
            <TableRow key={committer.username} className="group">
              <TableCell className="text-center font-medium text-muted-foreground sticky left-0 bg-card z-10">
                {committer.rank}
              </TableCell>
              <TableCell className="sticky left-14 bg-card z-10">
                <a
                  href={committer.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group/link"
                >
                  <Avatar className="h-10 w-10 shrink-0">
                    <AvatarImage
                      src={committer.avatarUrl}
                      alt={committer.username}
                    />
                    <AvatarFallback className="text-sm font-medium">
                      {committer.username.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col min-w-0">
                    <span className="font-medium flex items-center gap-1.5 group-hover/link:underline truncate">
                      {committer.name || committer.username}
                      <ExternalLink className="h-3 w-3 opacity-0 group-hover/link:opacity-100 transition-opacity shrink-0" />
                    </span>
                    <span className="text-sm text-muted-foreground truncate">
                      @{committer.username}
                    </span>
                  </div>
                </a>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                {committer.location ? (
                  <span className="flex items-center gap-1 text-muted-foreground text-sm">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate max-w-32">{committer.location}</span>
                  </span>
                ) : (
                  <span className="text-muted-foreground/50 text-sm">—</span>
                )}
              </TableCell>
              <TableCell className="text-right">
                <span className="tabular-nums">{committer.followers.toLocaleString()}</span>
              </TableCell>
              <TableCell className="text-right">
                <span className="tabular-nums">{committer.publicRepos.toLocaleString()}</span>
              </TableCell>
              <TableCell className="text-right">
                <span className="tabular-nums">{committer.contributions.toLocaleString()}</span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
