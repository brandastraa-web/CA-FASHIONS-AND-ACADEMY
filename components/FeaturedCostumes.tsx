const costumes = [
  {
    id: 1,
    name: "Royal Bridal Lehenga",
    price: "₹2,500 / Day",
    image: "https://placehold.co/400x500?text=Bridal+Lehenga",
  },
  {
    id: 2,
    name: "Traditional Saree",
    price: "₹1,000 / Day",
    image: "https://placehold.co/400x500?text=Traditional+Saree",
  },
  {
    id: 3,
    name: "Kids Fancy Dress",
    price: "₹500 / Day",
    image: "https://placehold.co/400x500?text=Kids+Fancy+Dress",
  },
];

export default function FeaturedCostumes() {
  return (
    <section className="bg-zinc-950 py-20 px-6">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-center text-4xl font-bold text-yellow-400">
          Featured Costumes
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {costumes.map((costume) => (
            <div
              key={costume.id}
              className="overflow-hidden rounded-2xl bg-black shadow-lg transition hover:scale-105"
            >
              <img
                src={costume.image}
                alt={costume.name}
                className="h-80 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white">
                  {costume.name}
                </h3>

                <p className="mt-3 text-yellow-400">
                  {costume.price}
                </p>

                <button className="mt-6 w-full rounded-full bg-yellow-500 py-3 font-semibold text-black hover:bg-yellow-400">
                  Rent Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
