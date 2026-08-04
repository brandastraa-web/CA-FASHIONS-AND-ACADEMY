const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const costumes = [
  // ---- Blazers ----
  {
    name: "Classic Black Tuxedo Blazer",
    category: "Blazers",
    price: 1500,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A timeless black tuxedo blazer with a sharp lapel — the essential tailored statement for any formal occasion.",
  },
  {
    name: "Royal Velvet Blazer",
    category: "Blazers",
    price: 1800,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A rich velvet blazer with a deep lustre, crafted for receptions and celebration evenings.",
  },
  {
    name: "Embroidered Wedding Blazer",
    category: "Blazers",
    price: 2200,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A hand-embroidered wedding blazer with intricate gold detailing for a regal groom edit.",
  },
  {
    name: "Slim-Fit Ivory Blazer",
    category: "Blazers",
    price: 1600,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A sleek slim-fit ivory blazer with a modern silhouette — refined and unforgettable.",
  },

  // ---- Sherwani ----
  {
    name: "Royal Gold Sherwani",
    category: "Sherwani",
    price: 3000,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A majestic gold sherwani with opulent embroidery, made for unforgettable grand entrances.",
  },
  {
    name: "Ivory Bridal Sherwani",
    category: "Sherwani",
    price: 3500,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A dreamy ivory bridal sherwani with hand-beaded accents and a flowing silhouette.",
  },
  {
    name: "Maroon Velvet Sherwani",
    category: "Sherwani",
    price: 2800,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A rich maroon velvet sherwani with elegant gold threadwork for classic ceremony charm.",
  },
  {
    name: "Embroidered Heritage Sherwani",
    category: "Sherwani",
    price: 3200,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A heritage sherwani with intricate traditional embroidery, blending royalty with timeless craft.",
  },
];

async function main() {
  const existing = await prisma.costume.count();
  console.log(`Existing costumes: ${existing}`);

  for (const c of costumes) {
    const created = await prisma.costume.create({
      data: c,
    });
    console.log(`Created: ${created.name} (${created.category})`);
  }

  const total = await prisma.costume.count();
  console.log(`Total costumes now: ${total}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
