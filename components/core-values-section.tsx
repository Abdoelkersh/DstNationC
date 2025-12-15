export default function CoreValuesSection() {
  const values = [
    { title: "Care", description: "Genuine concern for our community's wellbeing" },
    { title: "Sophistication", description: "Premium quality in every detail" },
    { title: "Simplicity", description: "Effortless experiences, complex logistics" },
    { title: "Innovation", description: "Pioneering new ways to connect" },
    { title: "Empathy", description: "Understanding diverse perspectives" },
    { title: "Sustainability", description: "Built for the long term" },
  ]

  return (
    <section className="py-20 md:py-32 px-4 md:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-16 text-center">
          Core <span className="text-[#CCF900]">Values</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, idx) => (
            <div
              key={idx}
              className="neon-border rounded-xl p-8 bg-black/40 backdrop-blur-sm hover:shadow-lg hover:shadow-[#CCF900]/20 transition-all duration-300 hover:bg-black/60"
            >
              <h3 className="text-2xl font-bold text-[#CCF900] mb-3">{value.title}</h3>
              <p className="text-[#FFFDDD] text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
