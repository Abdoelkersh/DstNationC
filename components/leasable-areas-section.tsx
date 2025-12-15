export default function LeasableAreasSection() {
  const areas = [
    {
      title: "Commercial Spaces",
      subtitle: "Food Trucks & Vendor Units",
      image: "/images/rooftop-food-court-daytime.jpg",
      features: [
        "Premium food truck spots",
        "Retail booth availability",
        "Kitchen & prep facilities",
        "High foot traffic guarantee",
      ],
    },
    {
      title: "Car Care Area",
      subtitle: "Service & Diagnostic Units",
      image: "/images/car-service-corridor.jpg",
      features: ["Lift-equipped workshops", "Diagnostic centers", "Customization bays", "24/7 Access & Setup Control"],
    },
    {
      title: "Events Arena",
      subtitle: "Stages & Performance Spaces",
      image: "/images/rooftop-stage-2.png",
      features: ["Outdoor stage setup", "Indoor performance area", "Rooftop cinema setup", "Event infrastructure"],
    },
  ]

  return (
    <section className="py-20 md:py-32 px-4 md:px-8 gradient-bg-green" id="spaces">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-4 text-center">
          Leasable <span className="text-[#CCF900]">Areas</span>
        </h2>
        <p className="text-center text-[#FFFDDD] mb-16 max-w-2xl mx-auto">
          Discover flexible spaces tailored for vendors, businesses, and creators
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {areas.map((area, idx) => (
            <div
              key={idx}
              className="group neon-border rounded-2xl overflow-hidden bg-black/40 backdrop-blur-sm hover:shadow-lg hover:shadow-[#CCF900]/30 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={area.image || "/placeholder.svg"}
                  alt={area.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#CCF900] mb-2">{area.title}</h3>
                <p className="text-[#CCCCCC] text-sm mb-6">{area.subtitle}</p>

                <ul className="space-y-3">
                  {area.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-start gap-3 text-[#FFFDDD] text-sm">
                      <span className="text-[#CCF900] mt-1">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="relative rounded-xl overflow-hidden h-64">
            <img
              src="/images/automotive-vendor-kiosks.png"
              alt="Automotive vendor kiosks"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white font-bold text-sm">Vendor Kiosks</div>
          </div>
          <div className="relative rounded-xl overflow-hidden h-64">
            <img
              src="/images/automotive-vendor-corridor.png"
              alt="Vendor corridor"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white font-bold text-sm">Commercial Corridor</div>
          </div>
          <div className="relative rounded-xl overflow-hidden h-64">
            <img
              src="/images/rooftop-food-trucks-colorful.jpg"
              alt="Colorful food trucks"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white font-bold text-sm">Food Truck Plaza</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="relative rounded-xl overflow-hidden h-64">
            <img
              src="/images/auto-gifts-booth.png"
              alt="Auto gifts and accessories"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white font-bold text-sm">Customizable Event Arena</div>
          </div>
          <div className="relative rounded-xl overflow-hidden h-64">
            <img
              src="/images/rooftop-food-trucks-sunset.jpg"
              alt="Rooftop sunset dining"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white font-bold text-sm">Dining Zone</div>
          </div>
        </div>
      </div>
    </section>
  )
}
