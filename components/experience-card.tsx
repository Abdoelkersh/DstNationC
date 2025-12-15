"use client"

import { useState } from "react"
import { ChevronRight } from "lucide-react"

interface Zone {
  title: string
  description: string
  images: string[]
}

export default function ExperienceCard({ zone }: { zone: Zone }) {
  const [currentImageIdx, setCurrentImageIdx] = useState(0)

  return (
    <div className="group neon-border rounded-2xl overflow-hidden bg-black/40 backdrop-blur-sm hover:bg-black/60 transition-all duration-300">
      {/* Image Gallery */}
      <div className="relative h-64 md:h-72 overflow-hidden bg-black/60">
        <img
          src={zone.images[currentImageIdx] || "/placeholder.svg"}
          alt={zone.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* Image Navigation */}
        <div className="absolute bottom-4 right-4 flex gap-2">
          {zone.images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImageIdx(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentImageIdx ? "bg-[#CCF900] w-6" : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{zone.title}</h3>
        <p className="text-[#CCCCCC] mb-6 leading-relaxed">{zone.description}</p>
        <button className="flex items-center gap-2 text-[#CCF900] font-bold hover:gap-4 transition-all">
          Learn More <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
