function WhyUs() {
  const features = [
    {
      number: "01",
      title: "PREMIUM COTTON",
      description:
        "Soft, breathable and made for everyday use. Your pocket deserves comfort too.",
      icon: "✦",
    },
    {
      number: "02",
      title: "STYLISH",
      description:
        "Small details matter. Every drop gets its own personality through style.",
      icon: "✺",
    },
    {
      number: "03",
      title: "REUSABLE",
      description:
        "Wash it. Use it. Repeat. One tiny upgrade to your everyday routine.",
      icon: "↻",
    },
    {
      number: "04",
      title: "POCKET FRIENDLY",
      description:
        "Premium vibes without making your wallet cry. Starting at just ₹199.",
      icon: "₹",
    },
  ];

  return (
    <section
      id="why-us"
      className="bg-black px-6 py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="grid gap-10 md:grid-cols-2 md:items-end">

          <div>
            <p className="mb-5 text-xs font-black uppercase tracking-[0.25em] text-lime-300">
              WHY RUMAL?
            </p>

            <h2 className="text-5xl font-black leading-[0.9] tracking-[-0.05em] md:text-7xl">
              SMALL
              <br />
              <span className="italic text-lime-300">
                THING.
              </span>
              <br />
              BIG ENERGY.
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-white/50 md:ml-auto">
            We took something you've probably never thought
            twice about and decided it deserved a little more
            personality.
          </p>

        </div>

        {/* Feature Grid */}
        <div className="mt-20 grid border-t border-white/15 md:grid-cols-2">

          {features.map((feature) => (
            <div
              key={feature.number}
              className="group border-b border-white/15 p-7 transition hover:bg-white/5 md:p-10"
            >

              <div className="flex items-start justify-between">

                <span className="text-xs font-bold text-white/30">
                  {feature.number}
                </span>

                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-300 text-xl font-black text-black transition group-hover:rotate-12 group-hover:scale-110">
                  {feature.icon}
                </span>

              </div>

              <h3 className="mt-12 text-2xl font-black tracking-tight">
                {feature.title}
              </h3>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/45">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

        {/* Bottom statement */}
        <div className="mt-20 overflow-hidden rounded-[2rem] bg-lime-300 px-6 py-10 text-black md:px-12 md:py-14">

          <p className="text-center text-3xl font-black leading-tight tracking-tight md:text-5xl">
            "NOT YOUR DAD'S RUMAL."
          </p>

          <p className="mt-4 text-center text-sm font-bold uppercase tracking-[0.2em]">
            And that's exactly the point.
          </p>

        </div>

      </div>
    </section>
  );
}

export default WhyUs;