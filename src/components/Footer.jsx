function Footer() {
  return (
    <footer className="bg-black px-6 pb-8 pt-20 text-white">
      <div className="mx-auto max-w-7xl">

        {/* Top Section */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <p className="text-3xl font-black tracking-tight">
              THE RUMAL CO<span className="text-sm">®</span>
            </p>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/50">
              Not just a rumal. It's a personality.
              Pocket essentials made for people who like
              their everyday things a little less boring.
            </p>

            <a
              href="#shop"
              className="mt-7 inline-flex rounded-full bg-lime-300 px-6 py-3 text-sm font-black text-black transition hover:scale-105"
            >
              SHOP THE DROPS →
            </a>
          </div>

          {/* Explore */}
          <div>
            <p className="mb-5 text-xs font-black uppercase tracking-[0.2em] text-lime-300">
              EXPLORE
            </p>

            <div className="flex flex-col gap-3 text-sm text-white/60">
              <a
                href="#home"
                className="transition hover:text-white"
              >
                Home
              </a>

              <a
                href="#shop"
                className="transition hover:text-white"
              >
                Shop
              </a>

              <a
                href="#why-us"
                className="transition hover:text-white"
              >
                Why Rumal?
              </a>

              <a
                href="#reviews"
                className="transition hover:text-white"
              >
                Reviews
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="mb-5 text-xs font-black uppercase tracking-[0.2em] text-lime-300">
              FOLLOW US
            </p>

            <div className="flex flex-col gap-3 text-sm text-white/60">
              <a
                href="#"
                className="transition hover:text-white"
              >
                Instagram ↗
              </a>

              <a
                href="#"
                className="transition hover:text-white"
              >
                Pinterest ↗
              </a>

              <a
                href="#"
                className="transition hover:text-white"
              >
                YouTube ↗
              </a>
            </div>
          </div>

        </div>

        {/* Big Brand Text */}
        <div className="mt-20 overflow-hidden border-t border-white/10 pt-10">
          <h2 className="whitespace-nowrap text-[16vw] font-black leading-none tracking-[-0.08em] text-white/[0.08]">
            RUMAL
          </h2>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-[11px] uppercase tracking-wider text-white/30 md:flex-row">

          <p>
            © 2026 THE RUMAL COMPANY. ALL RIGHTS RESERVED.
          </p>

          <div className="flex gap-6">
            <a
              href="#"
              className="transition hover:text-white"
            >
              Privacy
            </a>

            <a
              href="#"
              className="transition hover:text-white"
            >
              Terms
            </a>

            <span>
              Made with ✦ in India
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;