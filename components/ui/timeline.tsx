"use client"
import { useScroll, useTransform, motion } from "framer-motion"
import type React from "react"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"

interface TimelineEntry {
  id: string
  title: string
  date: string
  content: React.ReactNode
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)

  // Recalculate height when window resizes or content changes
  useEffect(() => {
    const updateHeight = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect()
        setHeight(rect.height)
      }
    }

    updateHeight()

    // Add resize listener to handle responsive changes
    window.addEventListener("resize", updateHeight)

    return () => {
      window.removeEventListener("resize", updateHeight)
    }
  }, [ref, data])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 20%", "end 80%"],
  })

  const heightTransform = useTransform(scrollYProgress, [0, 0.9], [0, height])
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1])

  return (
    <div className="w-full bg-white dark:bg-black text-black dark:text-white font-sans md:px-10" ref={containerRef}>
      <div className="max-w-7xl mx-auto py-20 px-4 md:px-8 lg:px-10 text-center">
        <h2 className="text-2xl md:text-5xl mb-4 max-w-4xl mx-auto font-bold">International Delegation Timeline</h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
          A chronicle of international delegations and cultural exchanges hosted by our student body.
        </p>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item, index) => (
          <div key={index} className="flex justify-start pt-10 md:pt-40 md:gap-10">
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <Link href={`/visits/timeline/${item.id}`} className="group">
                <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-white dark:bg-black flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: false, margin: "-100px" }}
                    className="h-4 w-4 rounded-full bg-gray-200 dark:bg-gray-800 border border-gray-400 dark:border-gray-600 p-2 group-hover:bg-blue-500 group-hover:border-blue-400 transition-colors"
                  />
                </div>
              </Link>
              <Link href={`/visits/timeline/${item.id}`} className="group">
                <motion.h3
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: false, margin: "-100px" }}
                  className="hidden md:block text-xl md:pl-20 md:text-5xl font-bold text-gray-500 dark:text-gray-400 group-hover:text-blue-500 transition-colors cursor-pointer"
                >
                  {item.date}
                </motion.h3>
              </Link>
            </div>

            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              <Link href={`/visits/timeline/${item.id}`} className="group block">
                <motion.h3
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: false, margin: "-100px" }}
                  className="md:hidden block text-2xl mb-4 text-left font-bold text-gray-500 dark:text-gray-400 group-hover:text-blue-500 transition-colors cursor-pointer"
                >
                  {item.date}
                </motion.h3>
                <motion.h4
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: false, margin: "-100px" }}
                  className="text-xl md:text-3xl mb-4 text-left font-bold text-black dark:text-white group-hover:text-blue-500 transition-colors cursor-pointer"
                >
                  {item.title}
                </motion.h4>
              </Link>
              <Link href={`/visits/timeline/${item.id}`} className="group block">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  viewport={{ once: false, margin: "-100px" }}
                  className="cursor-pointer transition-all hover:shadow-lg rounded-lg p-2 -m-2 hover:bg-gray-100 dark:hover:bg-gray-900"
                >
                  {item.content}
                </motion.div>
              </Link>
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-gradient-to-b from-transparent via-gray-300 dark:via-gray-700 to-transparent"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent rounded-full"
          />
        </div>
      </div>
    </div>
  )
}
