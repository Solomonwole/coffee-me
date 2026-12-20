import bcrypt from "bcryptjs";
import { prisma } from "./client.ts";
import { DrinkSize, Role, Temperature } from "../generated/prisma/enums.ts";

const stores = [
  {
    slug: "king-west",
    name: "Coffee Me King West",
    line1: "540 King St W",
    city: "Toronto",
    province: "ON",
    postalCode: "M5V 1M3",
    lat: 43.6447,
    lng: -79.3983,
    phone: "416-555-0101",
  },
  {
    slug: "yorkville",
    name: "Coffee Me Yorkville",
    line1: "100 Bloor St W",
    city: "Toronto",
    province: "ON",
    postalCode: "M5S 1M5",
    lat: 43.6696,
    lng: -79.3906,
    phone: "416-555-0102",
  },
  {
    slug: "the-beaches",
    name: "Coffee Me The Beaches",
    line1: "2000 Queen St E",
    city: "Toronto",
    province: "ON",
    postalCode: "M4L 1J2",
    lat: 43.6689,
    lng: -79.3007,
    phone: "416-555-0103",
  },
];

// weekday: 0 = Sunday
const hours = [
  { weekday: 0, opens: "08:00", closes: "18:00" },
  { weekday: 1, opens: "07:00", closes: "21:00" },
  { weekday: 2, opens: "07:00", closes: "21:00" },
  { weekday: 3, opens: "07:00", closes: "21:00" },
  { weekday: 4, opens: "07:00", closes: "21:00" },
  { weekday: 5, opens: "07:00", closes: "22:00" },
  { weekday: 6, opens: "08:00", closes: "22:00" },
];

const categories = [
  { slug: "hot-coffee", name: "Hot coffee", sortOrder: 1 },
  { slug: "iced", name: "Iced", sortOrder: 2 },
  { slug: "tea", name: "Tea", sortOrder: 3 },
  { slug: "seasonal", name: "Seasonal", sortOrder: 4 },
  { slug: "chocolate-and-more", name: "Chocolate & more", sortOrder: 5 },
];

const modifierGroups = [
  {
    name: "Milk",
    minSelect: 1,
    maxSelect: 1,
    sortOrder: 1,
    modifiers: [
      { name: "2% milk", priceCents: 0, isDefault: true },
      { name: "Whole milk", priceCents: 0 },
      { name: "Skim milk", priceCents: 0 },
      { name: "Oat milk", priceCents: 70 },
      { name: "Almond milk", priceCents: 70 },
    ],
  },
  {
    name: "Syrup",
    minSelect: 0,
    maxSelect: 3,
    sortOrder: 2,
    modifiers: [
      { name: "Vanilla", priceCents: 60, maxQty: 4 },
      { name: "Caramel", priceCents: 60, maxQty: 4 },
      { name: "Hazelnut", priceCents: 60, maxQty: 4 },
    ],
  },
  {
    name: "Extra shot",
    minSelect: 0,
    maxSelect: 1,
    sortOrder: 3,
    modifiers: [{ name: "Espresso shot", priceCents: 100, maxQty: 3 }],
  },
  {
    name: "Sweetener",
    minSelect: 0,
    maxSelect: 2,
    sortOrder: 4,
    modifiers: [
      { name: "Sugar", priceCents: 0, maxQty: 4 },
      { name: "Honey", priceCents: 30, maxQty: 2 },
    ],
  },
];

// smallCents = price of a small; each size up adds 50 cents.
type Drink = {
  slug: string;
  name: string;
  category: string;
  temperature: Temperature;
  smallCents: number;
  groups: string[];
  description: string;
};

const espresso = ["Milk", "Syrup", "Extra shot", "Sweetener"];
const drinks: Drink[] = [
  {
    slug: "drip-coffee",
    name: "Drip coffee",
    category: "hot-coffee",
    temperature: Temperature.HOT,
    smallCents: 199,
    groups: ["Milk", "Sweetener"],
    description: "Medium roast, brewed fresh every 30 minutes.",
  },
  {
    slug: "americano",
    name: "Americano",
    category: "hot-coffee",
    temperature: Temperature.HOT,
    smallCents: 299,
    groups: ["Milk", "Extra shot", "Sweetener"],
    description: "Espresso and hot water.",
  },
  {
    slug: "latte",
    name: "Latte",
    category: "hot-coffee",
    temperature: Temperature.HOT,
    smallCents: 429,
    groups: espresso,
    description: "Espresso with steamed milk.",
  },
  {
    slug: "cappuccino",
    name: "Cappuccino",
    category: "hot-coffee",
    temperature: Temperature.HOT,
    smallCents: 429,
    groups: espresso,
    description: "Espresso, steamed milk and thick foam.",
  },
  {
    slug: "flat-white",
    name: "Flat white",
    category: "hot-coffee",
    temperature: Temperature.HOT,
    smallCents: 469,
    groups: espresso,
    description: "Ristretto shots with velvety milk.",
  },
  {
    slug: "mocha",
    name: "Mocha",
    category: "hot-coffee",
    temperature: Temperature.HOT,
    smallCents: 489,
    groups: espresso,
    description: "Espresso, chocolate and steamed milk.",
  },
  {
    slug: "iced-coffee",
    name: "Iced coffee",
    category: "iced",
    temperature: Temperature.ICED,
    smallCents: 249,
    groups: ["Milk", "Syrup", "Sweetener"],
    description: "Chilled coffee over ice.",
  },
  {
    slug: "cold-brew",
    name: "Cold brew",
    category: "iced",
    temperature: Temperature.ICED,
    smallCents: 389,
    groups: ["Milk", "Syrup", "Sweetener"],
    description: "Steeped for 18 hours.",
  },
  {
    slug: "iced-latte",
    name: "Iced latte",
    category: "iced",
    temperature: Temperature.ICED,
    smallCents: 449,
    groups: espresso,
    description: "Espresso and cold milk over ice.",
  },
  {
    slug: "iced-caramel-macchiato",
    name: "Iced caramel macchiato",
    category: "iced",
    temperature: Temperature.ICED,
    smallCents: 519,
    groups: espresso,
    description: "Vanilla, milk, espresso and caramel drizzle.",
  },
  {
    slug: "black-tea",
    name: "Black tea",
    category: "tea",
    temperature: Temperature.HOT,
    smallCents: 199,
    groups: ["Milk", "Sweetener"],
    description: "Orange pekoe.",
  },
  {
    slug: "green-tea",
    name: "Green tea",
    category: "tea",
    temperature: Temperature.HOT,
    smallCents: 219,
    groups: ["Sweetener"],
    description: "Japanese sencha.",
  },
  {
    slug: "chai-latte",
    name: "Chai latte",
    category: "tea",
    temperature: Temperature.BOTH,
    smallCents: 449,
    groups: ["Milk", "Sweetener"],
    description: "Spiced black tea with steamed milk.",
  },
  {
    slug: "matcha-latte",
    name: "Matcha latte",
    category: "tea",
    temperature: Temperature.BOTH,
    smallCents: 499,
    groups: ["Milk", "Syrup", "Sweetener"],
    description: "Stone-ground matcha and milk.",
  },
  {
    slug: "pumpkin-spice-latte",
    name: "Pumpkin spice latte",
    category: "seasonal",
    temperature: Temperature.BOTH,
    smallCents: 549,
    groups: espresso,
    description: "Autumn favourite with real pumpkin.",
  },
  {
    slug: "peppermint-mocha",
    name: "Peppermint mocha",
    category: "seasonal",
    temperature: Temperature.BOTH,
    smallCents: 549,
    groups: espresso,
    description: "Mocha with peppermint and whipped cream.",
  },
  {
    slug: "maple-latte",
    name: "Maple latte",
    category: "seasonal",
    temperature: Temperature.HOT,
    smallCents: 529,
    groups: espresso,
    description: "Canadian maple and espresso.",
  },
  {
    slug: "hot-chocolate",
    name: "Hot chocolate",
    category: "chocolate-and-more",
    temperature: Temperature.HOT,
    smallCents: 329,
    groups: ["Milk", "Syrup"],
    description: "Rich chocolate with steamed milk.",
  },
  {
    slug: "white-hot-chocolate",
    name: "White hot chocolate",
    category: "chocolate-and-more",
    temperature: Temperature.HOT,
    smallCents: 359,
    groups: ["Milk", "Syrup"],
    description: "Creamy white chocolate.",
  },
  {
    slug: "steamer",
    name: "Vanilla steamer",
    category: "chocolate-and-more",
    temperature: Temperature.HOT,
    smallCents: 299,
    groups: ["Milk", "Syrup"],
    description: "Steamed milk with vanilla.",
  },
];

const sizes = [
  { size: DrinkSize.SMALL, volumeMl: 296, step: 0, isDefault: false },
  { size: DrinkSize.MEDIUM, volumeMl: 414, step: 1, isDefault: true },
  { size: DrinkSize.LARGE, volumeMl: 591, step: 2, isDefault: false },
];

// referralCode is required and unique, so staff get fixed codes.
const staff = [
  {
    email: "admin@coffeeme.test",
    name: "Ada Admin",
    role: Role.ADMIN,
    referralCode: "SEED-ADMIN",
    store: null,
  },
  {
    email: "barista@coffeeme.test",
    name: "Bo Barista",
    role: Role.BARISTA,
    referralCode: "SEED-BARISTA",
    store: "king-west",
  },
  {
    email: "courier@coffeeme.test",
    name: "Cy Courier",
    role: Role.COURIER,
    referralCode: "SEED-COURIER",
    store: "king-west",
  },
];

async function main() {
  const storeIds = new Map<string, string>();
  for (const { slug, ...data } of stores) {
    const store = await prisma.store.upsert({
      where: { slug },
      update: data,
      create: { slug, ...data },
    });
    storeIds.set(slug, store.id);
    for (const h of hours) {
      await prisma.storeHours.upsert({
        where: { storeId_weekday: { storeId: store.id, weekday: h.weekday } },
        update: { opens: h.opens, closes: h.closes },
        create: { storeId: store.id, ...h },
      });
    }
  }

  const categoryIds = new Map<string, string>();
  for (const { slug, ...data } of categories) {
    const category = await prisma.category.upsert({
      where: { slug },
      update: data,
      create: { slug, ...data },
    });
    categoryIds.set(slug, category.id);
  }

  const groupIds = new Map<string, string>();
  for (const { modifiers, name, ...data } of modifierGroups) {
    const group = await prisma.modifierGroup.upsert({
      where: { name },
      update: data,
      create: { name, ...data },
    });
    groupIds.set(name, group.id);
    for (const m of modifiers) {
      await prisma.modifier.upsert({
        where: { groupId_name: { groupId: group.id, name: m.name } },
        update: m,
        create: { groupId: group.id, ...m },
      });
    }
  }

  for (const [index, drink] of drinks.entries()) {
    const { slug, groups, smallCents, category, ...data } = drink;
    const fields = { ...data, categoryId: categoryIds.get(category)!, sortOrder: index };
    const product = await prisma.product.upsert({
      where: { slug },
      update: fields,
      create: { slug, ...fields },
    });

    for (const { step, ...size } of sizes) {
      const priceCents = smallCents + step * 50;
      await prisma.productSize.upsert({
        where: { productId_size: { productId: product.id, size: size.size } },
        update: { ...size, priceCents },
        create: { productId: product.id, ...size, priceCents },
      });
    }

    for (const [sortOrder, groupName] of groups.entries()) {
      const groupId = groupIds.get(groupName)!;
      await prisma.productModifierGroup.upsert({
        where: { productId_groupId: { productId: product.id, groupId } },
        update: { sortOrder },
        create: { productId: product.id, groupId, sortOrder },
      });
    }

    for (const storeId of storeIds.values()) {
      await prisma.storeProduct.upsert({
        where: { storeId_productId: { storeId, productId: product.id } },
        update: {},
        create: { storeId, productId: product.id },
      });
    }
  }

  // Dev-only password for the seeded staff. Never used outside local/test.
  const password = process.env.SEED_STAFF_PASSWORD ?? "coffee-dev-password";
  const passwordHash = await bcrypt.hash(password, 10);
  for (const { store, email, ...data } of staff) {
    const fields = { ...data, storeId: store ? storeIds.get(store)! : null, emailVerified: true };
    await prisma.user.upsert({
      where: { email },
      update: fields,
      create: { email, passwordHash, ...fields },
    });
  }

  // eslint-disable-next-line no-console
  console.info(
    `Seeded ${stores.length} stores, ${categories.length} categories, ${drinks.length} drinks, ${staff.length} staff`,
  );
}

try {
  await main();
} finally {
  await prisma.$disconnect();
}
