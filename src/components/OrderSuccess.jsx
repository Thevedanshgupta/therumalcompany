function OrderSuccess({ order, onContinue }) {
  return (
    <section className="flex min-h-screen items-center justify-center bg-black px-6 py-20 text-white">

      <div className="w-full max-w-2xl text-center">

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-lime-300 text-4xl text-black">
          ✓
        </div>

        <p className="mt-8 text-xs font-black uppercase tracking-[0.3em] text-lime-300">
          ORDER CONFIRMED
        </p>

        <h1 className="mt-4 text-5xl font-black leading-none tracking-[-0.05em] md:text-7xl">
          YOUR POCKET
          <br />
          JUST GOT BETTER.
        </h1>

        <p className="mx-auto mt-6 max-w-md text-white/50">
          Thanks, {order.name}. Your Rumal is officially
          on its way to you.
        </p>

        <div className="mx-auto mt-10 max-w-md rounded-[2rem] bg-white/10 p-6 text-left">

          <div className="flex justify-between border-b border-white/10 pb-4">
            <span className="text-sm text-white/40">
              Delivery to
            </span>

            <span className="max-w-[200px] text-right text-sm font-bold">
              {order.city}, {order.state}
            </span>
          </div>

          <div className="flex justify-between pt-4">
            <span className="text-sm text-white/40">
              Payment
            </span>

            <span className="text-sm font-bold">
              {order.payment}
            </span>
          </div>

        </div>

        <button
          onClick={onContinue}
          className="mt-8 rounded-full bg-lime-300 px-8 py-4 text-sm font-black text-black transition hover:scale-105"
        >
          CONTINUE SHOPPING →
        </button>

      </div>

    </section>
  );
}

export default OrderSuccess;