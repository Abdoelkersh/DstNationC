import { Theater, Building2, Sparkles, Store, Trophy, Wine } from "lucide-react"

export default function EventArenaSection() {
  const arenaDetails = [
    { label: "Outdoor Stage", icon: Theater },
    { label: "Indoor Levels", icon: Building2 },
    { label: "Rooftop Stage", icon: Sparkles },
    { label: "Vendor Booths", icon: Store },
    { label: "Test Drive Track", icon: Trophy },
    { label: "VIP Lounges", icon: Wine },
  ]

  return (
    <section className="py-20 md:py-32 px-4 md:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-4 text-center">
          Event <span className="text-[#CCF900]">Arena</span>
        </h2>
        <p className="text-center text-[#FFFDDD] mb-16 max-w-2xl mx-auto">
          Multi-level experiences designed for maximum engagement
        </p>

        <div className="mb-12 rounded-2xl overflow-hidden neon-border h-96 md:h-[500px]">
          <img
            src="/images/rooftop-stage-1.png"
            alt="Rooftop stage with LED screens"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Arena Features Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {arenaDetails.map((detail, idx) => {
            const IconComponent = detail.icon
            return (
              <div
                key={idx}
                className="neon-border rounded-xl p-8 bg-black/40 backdrop-blur-sm hover:bg-black/60 transition-all duration-300 flex flex-col items-center text-center group"
              >
                <IconComponent className="w-12 h-12 text-[#CCF900] mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-[#CCF900]">{detail.label}</h3>
              </div>
            )
          })}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="relative rounded-xl overflow-hidden h-80">
            <img
              src="/images/rooftop-food-trucks-twilight.jpg"
              alt="Rooftop food trucks at twilight"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white font-bold">Twilight Dining</div>
          </div>
          <div className="relative rounded-xl overflow-hidden h-80">
            <img
              src="/images/rooftop-food-trucks-evening.jpg"
              alt="Evening rooftop experience"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white font-bold">Evening Entertainment</div>
          </div>
          <div className="relative rounded-xl overflow-hidden h-80">
            <img
              src="/images/rooftop-stage-2.png"
              alt="Professional stage setup"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white font-bold">Main Stage</div>
          </div>
        </div>
        {/* </CHANGE> */}
      </div>
    </section>
  )
}
