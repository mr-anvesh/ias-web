import Image from "next/image"
import { getTimelineEvent } from "@/data"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

export default function TimelineDetailPage({ params }: { params: { id: string } }) {
  const item = getTimelineEvent(params.id)

  if (!item) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-10 px-4 md:px-8 lg:px-10">
      <ThemeToggle />

      <div className="max-w-4xl mx-auto">
        <Link href="/">
          <Button variant="ghost" className="mb-6 pl-0 flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Timeline
          </Button>
        </Link>

        <h1 className="text-3xl md:text-5xl font-bold mb-4">{item.title}</h1>

        <p className="text-muted-foreground text-lg mb-8">{item.date}</p>

        <div className="prose dark:prose-invert max-w-none mb-10">
          <p className="text-lg font-medium mb-6">{item.summary}</p>
          <p className="text-muted-foreground">{item.description}</p>
        </div>

        {item.achievements && (
          <div className="mb-10">
            <h2 className="text-xl md:text-2xl font-bold mb-4">Achievements</h2>
            <ul className="space-y-2">
              {item.achievements.map((achievement, index) => (
                <li key={index} className="flex gap-2 items-center text-muted-foreground">
                  <span className="text-green-500">✓</span> {achievement}
                </li>
              ))}
            </ul>
          </div>
        )}

        <h2 className="text-xl md:text-2xl font-bold mb-6">Gallery</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {item.images.map((image, index) => (
            <div key={index} className="relative aspect-square overflow-hidden rounded-lg">
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover transition-transform hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
