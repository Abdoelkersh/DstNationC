"use client"

import { Target, ShoppingBag, Palette } from "lucide-react"

export default function PartnerWithUsSection() {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact-form")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const partnerships = [
    {
      title: "Secure Your Venue",
      description: "Activate your brand inside DstNationC with unique on-ground exposure and memorable experiences.",
      icon: Target,
    },
    {
      title: "Vendor Registration",
      description: "Apply for a food truck spot, booth, workshop space, or event activation tailored to your business.",
      icon: ShoppingBag,
    },
    {
      title: "Collaborations & Media",
      description: "Creators, performers, and artists—we welcome unique experiences and creative partnerships.",
      icon: Palette,
    },
  ]

  return (
    <section className="py-20 md:py-32 px-4 md:px-8 bg-background" id="collaborate">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-4 text-center">
          Want to Be Part of <span className="text-[#CCF900]">DstNationC?</span>
        </h2>
        <p className="text-center text-[#FFFDDD] mb-16 max-w-2xl mx-auto text-lg">
          Join the hub of interesting people — whether you're a brand, vendor, creator, or sponsor.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {partnerships.map((partner, idx) => {
            const IconComponent = partner.icon
            return (
              <div
                key={idx}
                className="group neon-border rounded-2xl p-10 bg-black/40 backdrop-blur-sm hover:shadow-lg hover:shadow-[#CCF900]/30 transition-all duration-300 hover:-translate-y-2"
              >
                <IconComponent className="w-16 h-16 text-[#CCF900] mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold text-[#CCF900] mb-4">{partner.title}</h3>
                <p className="text-[#FFFDDD] leading-relaxed">{partner.description}</p>
              </div>
            )
          })}
        </div>
        {/* </CHANGE> */}
      </div>
    </section>
  )
}
