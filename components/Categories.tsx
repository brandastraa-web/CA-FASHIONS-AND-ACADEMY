const categories = [
  { name: "Bridal", emoji: "👰" },
  { name: "Traditional", emoji: "🥻" },
  { name: "Party Wear", emoji: "🎉" },
  { name: "Kids", emoji: "🧒" },
  { name: "Blazers", emoji: "🤵" },
  { name: "Sherwani", emoji: "👑" },
];

export default function Categories() {
  return (
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-4xl font-bold text-yellow-400 mb-12">
          Browse by Category
        </h2>

        <div className="grid gap-6 md:grid-cols-4">
          {categories.map((category) => (
            <div
              key={category.name}
              className="rounded-2xl bg-zinc-900 p-8 text-center border border-yellow-500/20 hover:scale-105 transition"
            >
              <div className="text-6xl">{category.emoji}</div>

              <h3 className="mt-5 text-2xl font-bold text-white">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}