import TimelineDemo from "@/components/timeline-demo"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <ThemeToggle />
      <TimelineDemo />
    </main>
  )
}
