"use client"

import { useEffect } from "react"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import OurStorySection from "@/components/our-story-section"
import VisionMissionSection from "@/components/vision-mission-section"
import CoreValuesSection from "@/components/core-values-section"
import LocationSection from "@/components/location-section"
import ExperienceSection from "@/components/experience-section"
import LeasableAreasSection from "@/components/leasable-areas-section"
import EventArenaSection from "@/components/event-arena-section"
import PartnerWithUsSection from "@/components/partner-with-us-section"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"

export default function Home() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth"

    // Handle anchor clicks to account for fixed header
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const anchor = target.closest('a[href^="#"]')
      if (anchor) {
        e.preventDefault()
        const href = anchor.getAttribute("href")
        if (href) {
          const element = document.querySelector(href)
          if (element) {
            const headerOffset = 64 // Height of fixed header
            const elementPosition = element.getBoundingClientRect().top
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset

            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth",
            })
          }
        }
      }
    }

    document.addEventListener("click", handleAnchorClick)
    return () => document.removeEventListener("click", handleAnchorClick)
  }, [])

  return (
    <>
      <Header />

      <main className="min-h-screen bg-background">
        <section id="home" className="scroll-mt-16">
          <HeroSection />
        </section>

        <section id="about" className="scroll-mt-16">
          <AboutSection />
        </section>

        <section id="our-story" className="scroll-mt-16">
          <OurStorySection />
          <VisionMissionSection />
          <CoreValuesSection />
          <LocationSection />
        </section>

        <section id="experience" className="scroll-mt-16">
          <ExperienceSection />
        </section>

        <section id="spaces" className="scroll-mt-16">
          <LeasableAreasSection />
          <EventArenaSection />
        </section>

        <section id="collaborate" className="scroll-mt-16">
          <PartnerWithUsSection />
        </section>

        <section id="contact" className="scroll-mt-16">
          <ContactForm />
        </section>

        <Footer />
      </main>
    </>
  )
}
