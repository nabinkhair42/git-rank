import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"

export function CommittersTableSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className="rounded-xl border bg-card overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="w-14 text-center font-semibold sticky left-0 bg-muted/50 z-10">
              Rank
            </TableHead>
            <TableHead className="font-semibold sticky left-14 bg-muted/50 z-10 min-w-[200px]">
              Name
            </TableHead>
            <TableHead className="font-semibold hidden sm:table-cell">Location</TableHead>
            <TableHead className="text-right font-semibold">Followers</TableHead>
            <TableHead className="text-right font-semibold">Repos</TableHead>
            <TableHead className="text-right font-semibold">Contributions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: count }).map((_, i) => (
            <TableRow key={i}>
              <TableCell className="text-center sticky left-0 bg-card z-10">
                <Skeleton className="h-5 w-6 mx-auto" />
              </TableCell>
              <TableCell className="sticky left-14 bg-card z-10">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full shrink-0" />
                  <div className="flex flex-col gap-1.5">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Skeleton className="h-4 w-20" />
              </TableCell>
              <TableCell className="text-right">
                <Skeleton className="h-4 w-16 ml-auto" />
              </TableCell>
              <TableCell className="text-right">
                <Skeleton className="h-4 w-12 ml-auto" />
              </TableCell>
              <TableCell className="text-right">
                <Skeleton className="h-4 w-14 ml-auto" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
