export default function WhyDstNationC() {
  const highlights = [
    {
      title: "Designed for Interesting People",
      description: "We curate experiences for those who seek more than the ordinary.",
      icon: "✨",
    },
    {
      title: "A Third Space Beyond Home & Work",
      description: "Your sanctuary for connection, creativity, and community.",
      icon: "🏢",
    },
    {
      title: "Food, Music, Cars & Culture",
      description: "All in One Hub. Everything you love, in one extraordinary place.",
      icon: "🎵",
    },
  ]

  return (
    <section className="py-20 md:py-32 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-4 text-center">
          Why <span className="text-[#CCF900]">DstNationC</span>?
        </h2>
        <p className="text-center text-[#CCCCCC] mb-16 text-lg">Three reasons to join the movement</p>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="neon-border rounded-xl p-8 text-center hover:shadow-lg hover:shadow-[#CCF900]/30 transition-all duration-300 bg-black/40 backdrop-blur-sm"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
              <p className="text-[#CCCCCC] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
