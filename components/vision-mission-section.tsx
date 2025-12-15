import { Target, Rocket } from "lucide-react"

export default function VisionMissionSection() {
  return (
    <section className="py-20 md:py-32 px-4 md:px-8 gradient-bg-green">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Vision Card */}
          <div className="neon-border rounded-2xl p-10 md:p-14 bg-black/40 backdrop-blur-sm">
            <Target className="w-12 h-12 mb-6 text-[#CCF900]" strokeWidth={1.5} />
            <h3 className="text-3xl font-bold text-[#CCF900] mb-6">Vision</h3>
            <p className="text-[#FFFDDD] leading-relaxed text-lg">
              To become the leading entertainment destination shaping experiences across the MENA region.
            </p>
          </div>

          {/* Mission Card */}
          <div className="neon-border rounded-2xl p-10 md:p-14 bg-black/40 backdrop-blur-sm">
            <Rocket className="w-12 h-12 mb-6 text-[#CCF900]" strokeWidth={1.5} />
            <h3 className="text-3xl font-bold text-[#CCF900] mb-6">Mission</h3>
            <p className="text-[#FFFDDD] leading-relaxed text-lg">
              Creating world-class hubs that give people the freedom to choose, the comfort to enjoy, and the power to
              shape their own experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
