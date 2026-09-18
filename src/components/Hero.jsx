function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#f5f1e8] px-6 pt-28"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* Text */}
        <div>

          <p className="mb-6 inline-block rounded-full border border-black/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]">
            Pocket essentials, reimagined
          </p>

          <h1 className="max-w-4xl text-6xl font-black leading-[0.88] tracking-[-0.06em] sm:text-7xl md:text-8xl">
            YOUR POCKET.
            <br />
            <span className="italic">YOUR VIBE.</span>
          </h1>

          <p className="mt-8 max-w-lg text-lg leading-relaxed text-black/60">
            Not just a rumal. It's a personality.
            Meet six stylish pocket essentials made
            for the generation that refuses to be boring.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#shop"
              className="rounded-full bg-black px-7 py-4 text-sm font-bold text-white transition hover:scale-105"
            >
              SHOP THE DROPS →
            </a>

            <a
              href="#why-us"
              className="rounded-full border border-black px-7 py-4 text-sm font-bold transition hover:bg-black hover:text-white"
            >
              WHY RUMAL?
            </a>
          </div>

          <div className="mt-12 flex gap-8">
            <div>
              <p className="text-2xl font-black">6</p>
              <p className="text-xs uppercase tracking-wider text-black/50">
                Unique Drops
              </p>
            </div>

            <div>
              <p className="text-2xl font-black">4.8★</p>
              <p className="text-xs uppercase tracking-wider text-black/50">
                Customer Rating
              </p>
            </div>

            <div>
              <p className="text-2xl font-black">100%</p>
              <p className="text-xs uppercase tracking-wider text-black/50">
                Reusable
              </p>
            </div>
          </div>

        </div>

        {/* Visual */}
        <div className="relative flex min-h-[500px] items-center justify-center">

          <div className="absolute h-72 w-72 rounded-full bg-lime-300 blur-3xl opacity-60" />

          <div className="relative rotate-[-6deg] rounded-[2rem] bg-black p-3 shadow-2xl transition duration-500 hover:rotate-0">
            <div className="flex h-[380px] w-[300px] items-center justify-center rounded-[1.5rem] bg-white">

              <div className="flex h-[380px] w-[300px] flex-col items-center justify-center overflow-hidden rounded-[1.5rem] bg-white">

                <img
                  src="/products/7.png"
                  alt="Rumal"
                  className="h-[260px] w-[260px] object-contain"
                />

                <p className="mt-4 text-2xl font-black">
                  RUMAL
                </p>

                <p className="text-xs uppercase tracking-[0.3em] text-black/40">
                  made different
                </p>

              </div>

            </div>
          </div>

          <div className="absolute bottom-12 right-4 rotate-6 rounded-full bg-black px-5 py-3 text-xs font-bold text-white shadow-xl md:right-12">
            NOT YOUR DAD'S RUMAL.
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;

