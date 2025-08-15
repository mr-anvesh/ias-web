export interface TimelineItem {
  id: string
  title: string
  date: string
  summary: string
  description: string
  images: {
    src: string
    alt: string
  }[]
  achievements?: string[]
}

export const timelineData: TimelineItem[] = [
  {
    id: "2024",
    title: "2024",
    date: "January 2024",
    summary: "Built and launched Aceternity UI and Aceternity UI Pro from scratch",
    description:
      "In early 2024, I embarked on an ambitious project to create a comprehensive UI library that would serve developers across various frameworks. After months of meticulous design and development, Aceternity UI was born. The library features over 100 components, animations, and templates that are fully customizable and responsive. The Pro version includes additional premium components and priority support.",
    images: [
      { src: "/placeholder.svg?height=500&width=500", alt: "Aceternity UI homepage" },
      { src: "/placeholder.svg?height=500&width=500", alt: "Component showcase" },
      { src: "/placeholder.svg?height=500&width=500", alt: "Animation library" },
      { src: "/placeholder.svg?height=500&width=500", alt: "Documentation page" },
    ],
  },
  {
    id: "early-2023",
    title: "Early 2023",
    date: "March 2023",
    summary: "Expanded the design system and created comprehensive documentation",
    description:
      "The first quarter of 2023 was dedicated to expanding the design system and creating comprehensive documentation. I focused on ensuring that every component was well-documented with examples and API references. This period also saw the introduction of the animation library that would later become a cornerstone of Aceternity UI. The documentation site was built using Next.js and MDX, allowing for interactive examples and live code editing.",
    images: [
      { src: "/placeholder.svg?height=500&width=500", alt: "Design system overview" },
      { src: "/placeholder.svg?height=500&width=500", alt: "Component documentation" },
      { src: "/placeholder.svg?height=500&width=500", alt: "Animation examples" },
      { src: "/placeholder.svg?height=500&width=500", alt: "Interactive playground" },
    ],
  },
  {
    id: "changelog",
    title: "Changelog",
    date: "Ongoing",
    summary: "Deployed 5 new components on Aceternity today",
    description:
      "The Aceternity project is constantly evolving with new components, features, and improvements being added regularly. This changelog section highlights the most recent updates and additions to the library. From new UI components to performance optimizations, each entry represents a step forward in making Aceternity the go-to UI solution for modern web development.",
    images: [
      { src: "/placeholder.svg?height=500&width=500", alt: "New card grid component" },
      { src: "/placeholder.svg?height=500&width=500", alt: "Startup template" },
      { src: "/placeholder.svg?height=500&width=500", alt: "File upload component" },
      { src: "/placeholder.svg?height=500&width=500", alt: "Registration form" },
    ],
    achievements: [
      "Card grid component",
      "Startup template Aceternity",
      "Random file upload lol",
      "Himesh Reshammiya Music CD",
      "Salman Bhai Fan Club registrations open",
    ],
  },
]

export function getTimelineItem(id: string): TimelineItem | undefined {
  return timelineData.find((item) => item.id === id)
}

export function getAllTimelineItems(): TimelineItem[] {
  return timelineData
}
