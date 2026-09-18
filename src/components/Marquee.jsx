function Marquee() {
  return (
    <section className="overflow-hidden bg-black py-5 text-white">
      <div className="flex w-max animate-[marquee_18s_linear_infinite] whitespace-nowrap">
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="flex items-center">
            {[
              "POCKET ESSENTIAL",
              "GEN-Z CLASSIC",
              "ZERO BORING RUMALS",
              "MADE FOR YOUR VIBE",
            ].map((text) => (
              <span
                key={text}
                className="mx-6 flex items-center gap-6 text-sm font-black uppercase tracking-[0.2em] md:text-base"
              >
                {text}
                <span className="text-lime-300">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Marquee;