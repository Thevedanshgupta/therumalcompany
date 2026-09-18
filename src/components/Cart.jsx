function Cart({
  cart,
  isOpen,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <>
      {/* Dark Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Cart Drawer */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-[#f5f1e8] shadow-2xl transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >

        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">

          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-black/40">
              YOUR BAG
            </p>

            <h2 className="text-2xl font-black">
              Cart
            </h2>
          </div>

          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition hover:scale-105"
          >
            ✕
          </button>

        </div>

        {/* Cart Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">

          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">

              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white text-4xl">
                🧵
              </div>

              <h3 className="text-2xl font-black">
                Your bag is empty.
              </h3>

              <p className="mt-2 max-w-xs text-sm text-black/50">
                Your pocket deserves some personality.
                Go pick a Rumal.
              </p>

              <button
                onClick={onClose}
                className="mt-6 rounded-full bg-black px-6 py-3 text-sm font-bold text-white"
              >
                SHOP THE DROPS →
              </button>

            </div>
          ) : (
            <div className="space-y-4">

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white p-4"
                >

                  <div className="flex gap-4">

                    {/* Product Image */}
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-[#e9e4d8]">
                      <span className="text-3xl">🧵</span>
                    </div>

                    {/* Details */}
                    <div className="flex min-w-0 flex-1 flex-col">

                      <div className="flex justify-between gap-3">

                        <div>
                          <p className="text-xs uppercase tracking-wider text-black/40">
                            {item.vibe}
                          </p>

                          <h3 className="font-black">
                            {item.name}
                          </h3>
                        </div>

                        <button
                          onClick={() => onRemove(item.id)}
                          className="text-xs font-bold text-black/30 hover:text-red-500"
                        >
                          REMOVE
                        </button>

                      </div>

                      <div className="mt-auto flex items-end justify-between">

                        <div className="flex items-center rounded-full border border-black/10">

                          <button
                            onClick={() => onDecrease(item.id)}
                            className="flex h-8 w-8 items-center justify-center font-bold"
                          >
                            −
                          </button>

                          <span className="w-8 text-center text-sm font-bold">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() => onIncrease(item.id)}
                            className="flex h-8 w-8 items-center justify-center font-bold"
                          >
                            +
                          </button>

                        </div>

                        <p className="font-black">
                          ₹{item.price * item.quantity}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* Bottom */}
        {cart.length > 0 && (
          <div className="border-t border-black/10 bg-white px-6 py-6">

            <div className="mb-2 flex justify-between text-sm">
              <span className="text-black/50">
                Subtotal
              </span>

              <span className="font-black">
                ₹{subtotal}
              </span>
            </div>

            <div className="mb-5 flex justify-between text-sm">
              <span className="text-black/50">
                Delivery
              </span>

              <span className="font-bold text-green-600">
                FREE
              </span>
            </div>

            <div className="mb-5 flex justify-between border-t border-black/10 pt-4">
              <span className="font-black">
                Total
              </span>

              <span className="text-xl font-black">
                ₹{subtotal}
              </span>
            </div>

            <button
              onClick={onCheckout}
              className="w-full rounded-full bg-black py-4 text-sm font-black text-white transition hover:bg-lime-300 hover:text-black active:scale-[0.98]"
            >
              PROCEED TO CHECKOUT →
            </button>

            <p className="mt-3 text-center text-[10px] uppercase tracking-wider text-black/30">
              Secure checkout • Free delivery
            </p>

          </div>
        )}

      </aside>
    </>
  );
}

export default Cart;