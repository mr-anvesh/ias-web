import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, ClockIcon, MapPinIcon, UsersIcon } from "lucide-react"

interface ProgramCardProps {
  title: string
  location: string
  duration: string
  dates: string
  price: string
  image: string
  description: string
  highlights: string[]
  participants: number
  category: string
}

export default function ProgramCard({
  title,
  location,
  duration,
  dates,
  price,
  image,
  description,
  highlights,
  participants,
  category,
}: ProgramCardProps) {
  return (
    <Card className="group overflow-hidden card-hover-effect border shadow-lg bg-card">
      <div className="relative overflow-hidden">
        <Image
          src={image}
          alt={title}
          width={400}
          height={240}
          className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <Badge className="bg-purple-500/90 text-white hover:bg-purple-500">
            {category}
          </Badge>
        </div>
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-semibold text-black">{price}</span>
        </div>
      </div>

      <CardHeader>
        <CardTitle className="text-xl mb-2 text-card-foreground">{title}</CardTitle>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center">
            <MapPinIcon className="h-4 w-4 mr-2 text-purple-500" />
            {location}
          </div>
          <div className="flex items-center">
            <ClockIcon className="h-4 w-4 mr-2 text-purple-500" />
            {duration}
          </div>
          <div className="flex items-center">
            <CalendarIcon className="h-4 w-4 mr-2 text-purple-500" />
            {dates}
          </div>
          <div className="flex items-center">
            <UsersIcon className="h-4 w-4 mr-2 text-purple-500" />
            {participants} participants
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-muted-foreground mb-4">{description}</p>
        <div className="space-y-1">
          <h4 className="font-semibold text-sm text-card-foreground">Program Highlights:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            {highlights.map((highlight, index) => (
              <li key={index} className="flex items-start">
                <span className="text-purple-500 mr-2">•</span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>

      <CardFooter>
        <button className="w-full bg-purple-500 text-white hover:bg-purple-600 transition-colors duration-200 py-2 px-4 rounded-md font-medium">
          Learn More
        </button>
      </CardFooter>
    </Card>
  )
}
