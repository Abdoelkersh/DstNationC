"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Film, Wrench, Music, Utensils } from "lucide-react"

export default function ExperienceSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const experiences = [
    {
      title: "Order from the Car",
      description: "Browse our curated selection of food trucks and vendors from your vehicle",
      icon: Utensils,
    },
    {
      title: "Service Your Car",
      description: "Professional workshops and diagnostic centers at your fingertips",
      icon: Wrench,
    },
    {
      title: "Join Live Events",
      description: "Music, performances, and community gatherings throughout the hub",
      icon: Music,
    },
    {
      title: "Rooftop Experiences: Stage Performances & Stand-Up Comedy",
      description: "Enjoy live performances, comedy shows, and entertainment under the stars",
      icon: Film,
    },
  ]

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % experiences.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + experiences.length) % experiences.length)

  const CurrentIcon = experiences[currentSlide].icon

  return (
    <section id="experience-section" className="py-20 md:py-32 px-4 md:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-16 text-center">
          The <span className="text-[#CCF900]">Experience</span>
        </h2>

        <div className="relative">
          {/* Slider */}
          <div className="overflow-hidden rounded-2xl neon-border bg-black/40 backdrop-blur-sm">
            <div className="relative h-96 md:h-80 p-8 md:p-16 flex flex-col justify-center">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#2A28FF]/10 to-[#CCF900]/10" />

              {/* Content */}
              <div className="relative z-10 text-center">
                <div className="flex justify-center mb-6">
                  <CurrentIcon className="w-20 h-20 md:w-24 md:h-24 text-[#CCF900]" />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-[#CCF900] mb-4">
                  {experiences[currentSlide].title}
                </h3>
                <p className="text-[#FFFDDD] text-lg max-w-2xl mx-auto">{experiences[currentSlide].description}</p>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute -left-4 md:-left-16 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full neon-border hover:bg-[#CCF900]/10 transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-[#CCF900]" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute -right-4 md:-right-16 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full neon-border hover:bg-[#CCF900]/10 transition-all"
          >
            <ChevronRight className="w-6 h-6 text-[#CCF900]" />
          </button>

          {/* Slide Indicators */}
          <div className="flex justify-center gap-3 mt-8">
            {experiences.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === currentSlide ? "bg-[#CCF900] w-8" : "bg-[#3A3A3A]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
