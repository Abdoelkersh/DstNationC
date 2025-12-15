export default function EventsSection() {
  const images = ["/images/roof-20stage-2001.png", "/images/06.png", "/images/roof-2002.png", "/images/car-20022.jpeg"]

  return (
    <section className="py-20 md:py-32 px-4 md:px-8 gradient-bg">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-center mb-16">
          <span className="text-white">Events &</span> <span className="text-[#CCF900]">Community</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {images.map((img, idx) => (
            <div key={idx} className="relative h-56 md:h-64 rounded-xl overflow-hidden group cursor-pointer">
              <img
                src={img || "/placeholder.svg"}
                alt={`Event ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-2xl md:text-4xl font-bold text-white mb-4">
            A Hub Built for <span className="text-[#CCF900]">Community, Creativity & Experience</span>
          </p>
        </div>
      </div>
    </section>
  )
}
