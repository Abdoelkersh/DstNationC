export default function AboutSection() {
  return (
    <section className="py-20 md:py-32 px-4 md:px-8 gradient-bg-blue">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-2xl md:text-3xl font-bold text-[#CCF900] mb-12 text-center">Behind The Name</h3>

        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg md:text-2xl text-[#FFFDDD] leading-relaxed font-light">
            <span className="text-[#CCF900] font-bold">Life has its destinations:</span> A is home, B is work, C is{" "}
            <span className="font-bold">DstNationC</span> — the place to unwind, connect, and enjoy.
          </p>
          <p className="text-lg md:text-2xl text-[#FFFDDD] mt-6 leading-relaxed font-light">
            A <span className="text-[#CCF900] font-bold">third place</span> for unique people seeking unique
            experiences.
          </p>
        </div>
      </div>
    </section>
  )
}
