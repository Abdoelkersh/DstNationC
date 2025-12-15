import { MapPin } from "lucide-react"

export default function LocationSection() {
  return (
    <section className="py-20 md:py-32 px-4 md:px-8 gradient-bg-blue">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-6 text-center">
          Our First Destination: <span className="text-[#CCF900]">Mohandeseen&apos;s Largest Garage</span>
        </h2>
        <p className="text-center text-[#CCF900] mb-4 font-semibold text-lg">
          We are expanding soon — this is only our first location.
        </p>
        <div className="flex justify-center mb-12">
          <a
            href="https://maps.app.goo.gl/bQudwX9sW8CwP3JFA"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 bg-[#CCF900] text-[#1C1C1C] font-bold rounded-lg hover:shadow-lg hover:shadow-[#CCF900]/50 transition-all duration-300 hover:scale-105"
          >
            <MapPin className="w-5 h-5" />
            View on Maps
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="relative rounded-2xl overflow-hidden h-80">
            <img
              src="/images/rooftop-food-trucks-sunset.jpg"
              alt="Rooftop dining with food trucks"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white font-bold">Social Dining</div>
          </div>

          <div className="relative rounded-2xl overflow-hidden h-80">
            <img src="/images/test-car-garage.jpg" alt="Interior garage space" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white font-bold">Test Garage</div>
          </div>

          <div className="relative rounded-2xl overflow-hidden h-80">
            <img
              src="/images/test-drive-track.png"
              alt="Test drive track with safety cones"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white font-bold">Test Drive Track</div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="neon-border rounded-lg p-6 bg-black/40 backdrop-blur-sm text-center">
            <div className="text-3xl font-bold text-[#CCF900] mb-2">30,000+</div>
            <p className="text-[#FFFDDD] text-sm">Square Meters of Space</p>
          </div>
          <div className="neon-border rounded-lg p-6 bg-black/40 backdrop-blur-sm text-center">
            <div className="text-3xl font-bold text-[#CCF900] mb-2">3</div>
            <p className="text-[#FFFDDD] text-sm">Distinct Experience Zones</p>
          </div>
          <div className="neon-border rounded-lg p-6 bg-black/40 backdrop-blur-sm text-center">
            <div className="text-3xl font-bold text-[#CCF900] mb-2">24/7</div>
            <p className="text-[#FFFDDD] text-sm">Year-Round Access</p>
          </div>
        </div>
      </div>
    </section>
  )
}
