const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const costumes = [
  {
    name: "Royal Bridal Lehenga",
    category: "Bridal",
    price: 2500,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A regal hand-embroidered bridal lehenga with intricate gota work, perfect for your grand entrance.",
  },
  {
    name: "Heritage Banarasi Saree",
    category: "Traditional",
    price: 1200,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "Timeless Banarasi silk saree with gold zari accents, elegant for ceremonies and receptions.",
  },
  {
    name: "Midnight Reception Gown",
    category: "Reception",
    price: 3000,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A stunning shimmering midnight-blue gown with a flowing silhouette for after-dark elegance.",
  },
  {
    name: "Glam Party Gown",
    category: "Party Wear",
    price: 1800,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "Bold and dazzling party gown with sequin detailing, made for the room to remember.",
  },
  {
    name: "Little Prince Suit",
    category: "Kids",
    price: 600,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A charming tailored suit for little ones, combining comfort with grand character.",
  },
  {
    name: "Couture Premium Gown",
    category: "Premium",
    price: 5000,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "An exclusive designer couture gown with hand-beaded details — the rare, unforgettable piece.",
  },
  {
    name: "Ivory Bridal Gown",
    category: "Bridal",
    price: 4500,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A dreamy ivory bridal gown in soft lace with a dramatic train — pure luxury.",
  },
  {
    name: "Royal Reception Anarkali",
    category: "Reception",
    price: 2200,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A floor-length royal anarkali in rich jewel tones, perfect for your reception edit.",
  },
  {
    name: "Classic Party Saree",
    category: "Party Wear",
    price: 900,
    image: "/costumes/costume1.jpg.jpg",
    description:
      "A chic and versatile party saree with contemporary draping details.",
  },
];

async function main() {
  const existing = await prisma.costume.count();
  console.log(`Existing costumes: ${existing}`);

  for (const c of costumes) {
    const created = await prisma.costume.create({
      data: c,
    });
    console.log(`Created: ${created.name}`);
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
