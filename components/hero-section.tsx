"use client"

import { useState, useEffect } from "react"
import { ChevronDown } from "lucide-react"

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const images = [
    "/images/out1.png",
    "/images/out2.png",
    "/images/out3.png",
    "/images/out4.png",
    "/images/out5.png",
    "/images/out6.png",
    "/images/out8.png",
    "/images/out9.png",
    "/images/out10.png",
    "/images/roof-20stage-2001.png",
    "/images/roof-20stage-2002.png",
    "/images/rooftop-food-court-daytime.jpg",
    "/images/rooftop-food-trucks-colorful.jpg",
    "/images/rooftop-food-trucks-evening.jpg",
    "/images/rooftop-food-trucks-sunset.jpg",
    "/images/rooftop-food-trucks-twilight.jpg",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleExploreClick = () => {
    const section = document.getElementById("experience-section")
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Slideshow Background */}
      <div className="absolute inset-0">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-750 ${
              idx === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/60" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center">
        <div className="text-center px-4 md:px-8">
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 neon-glow slide-in">DstNationC</h1>
          <p className="text-xl md:text-3xl text-[#FFFDDD] mb-12 max-w-2xl mx-auto font-light">
            The Hub for Interesting People
          </p>
          <button
            onClick={handleExploreClick}
            className="px-8 md:px-12 py-4 md:py-5 bg-[#CCF900] text-[#1C1C1C] font-bold text-lg md:text-xl rounded-full hover:shadow-lg hover:shadow-[#CCF900]/50 transition-all duration-300 hover:scale-105 neon-border cursor-pointer"
          >
            Explore The Experience
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown className="w-8 h-8 text-[#CCF900]" />
      </div>
    </div>
  )
}
