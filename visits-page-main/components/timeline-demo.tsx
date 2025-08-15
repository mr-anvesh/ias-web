"use client"
import Image from "next/image"
import { Timeline } from "@/components/ui/timeline"
import { timelineEvents } from "@/data"

export default function TimelineDemo() {
  const data = timelineEvents.map((item) => ({
    id: item.id,
    title: item.title,
    date: item.date,
    content: (
      <div>
        <p className="text-neutral-200 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">{item.summary}</p>
        {item.achievements && (
          <div className="mb-8">
            {item.achievements.slice(0, 3).map((achievement, index) => (
              <div
                key={index}
                className="flex gap-2 items-center text-neutral-300 dark:text-neutral-300 text-xs md:text-sm"
              >
                ✅ {achievement}
              </div>
            ))}
            {item.achievements.length > 3 && (
              <div className="text-neutral-400 dark:text-neutral-400 text-xs md:text-sm mt-2">
                + {item.achievements.length - 3} more achievements
              </div>
            )}
          </div>
        )}
        <div className="grid grid-cols-2 gap-4">
          {item.images.slice(0, 4).map((image, index) => (
            <Image
              key={index}
              src={image.src || "/placeholder.svg"}
              alt={image.alt}
              width={500}
              height={500}
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
            />
          ))}
        </div>
      </div>
    ),
  }))

  return (
    <div className="w-full">
      <Timeline data={data} />
    </div>
  )
}
