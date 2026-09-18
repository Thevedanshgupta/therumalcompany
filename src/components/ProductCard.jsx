function ProductCard({ product, onAddToCart }) {
  return (
    <article className="group relative overflow-hidden rounded-[2rem] bg-white">

      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-[#e9e4d8]">

        {product.badge && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-black px-3 py-1.5 text-[10px] font-black tracking-wider text-white">
            {product.badge}
          </span>
        )}

        <div className="flex h-full items-center justify-center transition duration-500 group-hover:scale-105">

          <div className="relative h-56 w-56 rotate-[-8deg] rounded-2xl  shadow-xl transition duration-500 group-hover:rotate-[-2deg]">
            {/* <div className="absolute inset-4 rounded-xl border-2 border-dashed border-black/10" /> */}

            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Quick view */}
        <button className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-16 rounded-full bg-white px-5 py-2.5 text-xs font-bold opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          QUICK VIEW
        </button>

      </div>

      {/* Product Details */}
      <div className="p-5">

        <div className="flex items-start justify-between gap-4">

          <div>
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-black/40">
              {product.vibe}
            </p>

            <h3 className="text-xl font-black">
              {product.name}
            </h3>
          </div>

          <p className="text-lg font-black">
            ₹{product.price}
          </p>

        </div>

        <p className="mt-3 text-sm leading-relaxed text-black/50">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mt-4 flex items-center gap-2">

          <span className="text-sm">
            ★★★★★
          </span>

          <span className="text-xs font-bold">
            {product.rating}
          </span>

          <span className="text-xs text-black/40">
            ({product.reviews})
          </span>

        </div>

        {/* Add to cart */}
        <button
          onClick={() => onAddToCart(product)}
          className="mt-5 flex w-full items-center justify-center rounded-full bg-black py-3.5 text-sm font-bold text-white transition hover:bg-lime-300 hover:text-black active:scale-95"
        >
          ADD TO CART +
        </button>

      </div>

    </article>
  );
}

export default ProductCard;