import { Header } from "@/components/header"
import { CommittersList } from "@/components/committers-list"
import { GithubIcon } from "@/components/github-icon"

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="max-w-5xl mx-auto px-4 py-8 flex-1 w-full">
        {/* Hero Section */}
        <div className="text-center mb-12 mt-12">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
            Git Rank
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Global rankings of GitHub developers by followers, repositories, and contributions.
          </p>
        </div>

        {/* Committers List */}
        <CommittersList />
      </main>

      {/* Footer */}
      <footer className="border-t py-8 mt-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <GithubIcon className="h-5 w-5" />
              <span className="text-sm font-medium">Git Rank</span>
            </div>
            <p className="text-sm text-muted-foreground text-center sm:text-right">
              Data fetched from GitHub API. Updated every 10 minutes.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
