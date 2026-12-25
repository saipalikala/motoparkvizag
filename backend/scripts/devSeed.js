/**
 * scripts/devSeed.js — catalog seed for the in-memory dev database.
 *
 * Mirrors the sample catalog the motopark-v3 frontend ships as mock data, so the
 * API-driven store looks the same whether it is served live from here or from
 * the frontend's offline fallback. Image paths point at files motopark-v3 serves
 * from its own /public (e.g. /products/helmet.1.png), so the <img> resolves
 * against the frontend origin, not this API.
 *
 * Exported as a function (no connect / disconnect) so the dev bootstrap can run
 * it against an already-open connection. Wipes the collections it owns first.
 */
import Category from "../models/categoryModel.js";
import Product from "../models/productModel.js";

const CATEGORIES = [
  { name: "Helmets", slug: "helmets", description: "Full-face, modular and open-face lids." },
  { name: "Riding Gear", slug: "riding-gear", description: "Jackets, gloves and protection." },
  { name: "Luggage", slug: "luggage", description: "Top boxes, tail bags and tank bags." },
];

/** One default variant carrying the product image + a little stock across sizes. */
const variant = (image) => ({
  color: "#1a1a1a",
  colorName: "Default",
  images: image ? [image] : [],
  sizes: [
    { size: "M", stock: 8 },
    { size: "L", stock: 6 },
    { size: "XL", stock: 3 },
  ],
});

const PRODUCTS = [
  { name: "Sonic GP", brand: "Axor", category: "Helmets", description: "Full-face racing lid", price: 12499, originalPrice: 14999, featured: true, newArrival: true, variants: [variant("/products/4.5helmet.1.png")] },
  { name: "Apex Lightning", brand: "Axor", category: "Helmets", description: "Full-face sport helmet", price: 4799, variants: [variant("/products/helmet.1.png")] },
  { name: "Stellar", brand: "SMK", category: "Helmets", description: "Modular touring helmet", price: 5499, variants: [variant("/products/helmet.2.png")] },
  { name: "Street X", brand: "Axor", category: "Helmets", description: "Urban full-face", price: 3299, variants: [variant("/products/helmet.3.png")] },
  { name: "Typhoon", brand: "SMK", category: "Helmets", description: "Entry-level full-face", price: 2199, variants: [variant("/products/helmet.4.png")] },
  { name: "Fly Street Mesh", brand: "Viaterra", category: "Riding Gear", description: "Summer mesh riding jacket", price: 7999, originalPrice: 8999, newArrival: true, variants: [variant("/products/jacket.jpg")] },
  { name: "SH48", brand: "SHAD", category: "Luggage", description: "48L top box", price: 11299, trending: true, variants: [variant("/products/topbox.jpg")] },
  { name: "Claw Tank Bag", brand: "Viaterra", category: "Luggage", description: "Magnetic tank bag", price: 4299, variants: [variant("/products/tankbag.jpg")] },
];

export async function seedDevCatalog() {
  await Category.deleteMany({});
  await Category.insertMany(CATEGORIES);

  await Product.deleteMany({});
  const docs = await Product.insertMany(PRODUCTS);

  return { categories: CATEGORIES.length, products: docs.length };
}
