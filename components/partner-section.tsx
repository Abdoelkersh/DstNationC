export default function PartnerSection() {
  const partnerOptions = [
    {
      title: "Become a Sponsor",
      description: "Activate your brand inside DstNationC with unique on-ground exposure.",
      cta: "Sponsor Now",
    },
    {
      title: "Vendor Registration",
      description: "Apply for a food truck spot, booth, workshop space, or event activation.",
      cta: "Apply as Vendor",
    },
    {
      title: "Collaborations & Media",
      description: "Creators, performers, and artists — we welcome unique experiences.",
      cta: "Get Involved",
    },
  ]

  return (
    <section className="py-20 md:py-32 px-4 md:px-8 gradient-bg-blue">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-4 text-center">
          Partner With <span className="text-[#CCF900]">DstNationC</span>
        </h2>
        <p className="text-center text-[#FFFDDD] mb-16 text-lg max-w-2xl mx-auto">
          Join the hub of interesting people — whether you&apos;re a brand, vendor, creator, or sponsor.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {partnerOptions.map((option, idx) => (
            <div
              key={idx}
              className="neon-border rounded-xl p-8 bg-black/40 backdrop-blur-sm hover:bg-black/60 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-[#CCF900] mb-4">{option.title}</h3>
              <p className="text-[#FFFDDD] mb-6 leading-relaxed">{option.description}</p>
              <button className="w-full px-6 py-2 bg-[#CCF900] text-[#1C1C1C] font-bold rounded-lg hover:shadow-lg hover:shadow-[#CCF900]/50 transition-all duration-300">
                {option.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
