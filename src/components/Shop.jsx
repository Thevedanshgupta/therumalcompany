import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "./ProductCard";

function Shop({ onAddToCart }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Classic",
    "Bold",
    "Playful",
    "Calm",
    "Fresh",
    "Soft",
  ];

  const filteredProducts =
    activeFilter === "All"
      ? products
      : products.filter((product) => product.vibe === activeFilter);

  return (
    <section
      id="shop"
      className="bg-[#f5f1e8] px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.25em] text-black/40">
              THE COLLECTION
            </p>

            <h2 className="max-w-3xl text-5xl font-black leading-[0.9] tracking-[-0.05em] md:text-7xl">
              6 DROPS.
              <br />
              <span className="italic">ZERO BORING RUMALS.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-black/50">
            Pick your personality. Every Rumal is designed
            to make the most underrated pocket essential
            a little more interesting.
          </p>

        </div>

        {/* Filters */}
        <div className="mt-12 flex gap-2 overflow-x-auto pb-2">

          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold transition ${
                activeFilter === filter
                  ? "bg-black text-white"
                  : "border border-black/15 bg-white hover:bg-black hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}

        </div>

        {/* Products */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Shop;