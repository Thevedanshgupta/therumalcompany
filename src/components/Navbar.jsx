function Navbar({ cartCount, onCartClick }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4">
      <div className="mx-auto max-w-7xl rounded-full border border-black/10 bg-white/90 backdrop-blur-xl px-5 py-3 shadow-sm">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            className="text-lg font-black tracking-tight"
          >
            THE RUMAL CO<span className="text-sm">®</span>
          </a>

          {/* Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#home" className="hover:opacity-50 transition">
              Home
            </a>

            <a href="#shop" className="hover:opacity-50 transition">
              Shop
            </a>

            <a href="#why-us" className="hover:opacity-50 transition">
              Why Us
            </a>

            <a href="#reviews" className="hover:opacity-50 transition">
              Reviews
            </a>
          </div>

          {/* Cart */}
          <button
            onClick={onCartClick}
            className="relative rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white transition hover:scale-105"
          >
            Cart

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-lime-300 text-xs font-black text-black">
                {cartCount}
              </span>
            )}
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;