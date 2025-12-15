export default function PartnerAdvantagesSection() {
  const advantages = [
    "Direct access to 10,000+ engaged community members monthly",
    "Multi-channel brand visibility across all three experience zones",
    "Integrated ticketing and vendor management system",
    "Professional event coordination and technical support",
    "Media coverage and social media amplification",
    "Exclusive networking opportunities with industry leaders",
    "Flexible sponsorship packages tailored to your budget",
    "Priority booking for premium showcase locations",
  ]

  return (
    <section className="py-20 md:py-32 px-4 md:px-8 gradient-bg-blue">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-16 text-center">
          Event Partner <span className="text-[#CCF900]">Advantages</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {advantages.map((advantage, idx) => (
            <div
              key={idx}
              className="neon-border rounded-xl p-6 md:p-8 bg-black/40 backdrop-blur-sm hover:shadow-lg hover:shadow-[#CCF900]/20 transition-all duration-300 flex items-start gap-4"
            >
              <div className="text-3xl text-[#CCF900] flex-shrink-0 mt-1">📌</div>
              <p className="text-[#FFFDDD] font-medium">{advantage}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
