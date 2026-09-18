function Reviews() {
  const reviews = [
    {
      name: "Aarav",
      handle: "@aarav.exe",
      rating: 5,
      text: "Bro I genuinely didn't know a rumal could look this good 😭",
    },
    {
      name: "Mehak",
      handle: "@mehak.jpg",
      rating: 5,
      text: "The stylish is actually so clean. Got the Lavender Haze and I'm obsessed.",
    },
    {
      name: "Rohan",
      handle: "@rohanoffline",
      rating: 4,
      text: "Bought one for myself and then my friends started asking where I got it from 😂",
    },
  ];

  return (
    <section
      id="reviews"
      className="bg-[#f5f1e8] px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.25em] text-black/40">
              PEOPLE ARE TALKING
            </p>

            <h2 className="text-5xl font-black leading-[0.9] tracking-[-0.05em] md:text-7xl">
              4.8
              <span className="ml-2 text-lime-500">★</span>
            </h2>

            <p className="mt-3 text-sm text-black/50">
              Based on 561+ happy pocket owners
            </p>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-black/50">
            Apparently people have opinions about their
            rumals. And honestly, we love that for them.
          </p>

        </div>

        {/* Reviews */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">

          {reviews.map((review) => (
            <article
              key={review.name}
              className="rounded-[2rem] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="flex items-center justify-between">

                <div className="flex gap-1 text-sm">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span key={index}>
                      {index < review.rating ? "★" : "☆"}
                    </span>
                  ))}
                </div>

                <span className="text-xs text-black/30">
                  VERIFIED
                </span>

              </div>

              <p className="mt-10 text-lg font-bold leading-relaxed">
                “{review.text}”
              </p>

              <div className="mt-10 flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-sm font-black text-white">
                  {review.name[0]}
                </div>

                <div>
                  <p className="text-sm font-black">
                    {review.name}
                  </p>

                  <p className="text-xs text-black/40">
                    {review.handle}
                  </p>
                </div>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Reviews;