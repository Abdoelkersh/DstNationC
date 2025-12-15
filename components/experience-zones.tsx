"use client"
import ExperienceCard from "./experience-card"

export default function ExperienceZones() {
  const zones = [
    {
      title: "Underground Food Trailers",
      description:
        "Discover eclectic food vendors in our unique underground marketplace. From gourmet street food to global cuisines, every taste finds its home here.",
      images: ["/images/04.png", "/images/06.png"],
    },
    {
      title: "Rooftop Stage",
      description:
        "Experience music, art, and culture under the open sky. Our state-of-the-art rooftop stage hosts performances that will elevate your soul.",
      images: ["/images/roof-20stage-2002.png", "/images/roof-20stage-2001.png"],
    },
    {
      title: "Test Drive & Cars",
      description:
        "Automotive enthusiasts, this is your playground. Show off your ride, test drive the latest, and connect with the car community.",
      images: ["/images/06.png", "/images/car-20022.jpeg"],
    },
    {
      title: "Workshops Zone",
      description:
        "Learn, create, and innovate. Our workshop spaces host everything from DIY projects to professional demonstrations.",
      images: ["/images/04.png", "/images/car-20022.jpeg"],
    },
  ]

  return (
    <section className="py-20 md:py-32 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-4 text-center">
          Experience <span className="text-[#CCF900]">Zones</span>
        </h2>
        <p className="text-center text-[#CCCCCC] mb-16 text-lg">Four unique spaces, one incredible hub</p>

        <div className="grid md:grid-cols-2 gap-8">
          {zones.map((zone, idx) => (
            <ExperienceCard key={idx} zone={zone} />
          ))}
        </div>
      </div>
    </section>
  )
}
