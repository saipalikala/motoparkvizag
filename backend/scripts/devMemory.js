/**
 * scripts/devMemory.js — run the full backend against a throwaway in-memory MongoDB.
 *
 * Why: there is no local mongod/Docker on this machine, and the production cluster
 * is (correctly) off-limits to a dev server. mongodb-memory-server spins up a real
 * mongod in-process, so the API runs with zero secrets and a known seeded catalog.
 * Data is ephemeral — it is re-seeded on every start.
 *
 * Run with:  npm run dev:memory   (from backend/)
 *
 * Boot order matters: PORT and MONGO_URI are read when server.js is imported, so
 * the environment is set BEFORE any import of the app. We connect + seed, then
 * disconnect (the mongod instance keeps the data) and let server.js connect fresh.
 */
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";

const mongod = await MongoMemoryServer.create({ instance: { dbName: "motopark_dev" } });

// getUri(dbName) returns e.g. mongodb://127.0.0.1:<port>/motopark_dev — the explicit
// db name is required by the config/db.js guard.
process.env.MONGO_URI = mongod.getUri("motopark_dev");
process.env.NODE_ENV = process.env.NODE_ENV || "development";
process.env.PORT = process.env.PORT || "5050";
process.env.JWT_SECRET = process.env.JWT_SECRET || "dev-only-secret";

console.log(`🧪 In-memory MongoDB ready → ${process.env.MONGO_URI}`);

// Connect + seed against the live mongod, then disconnect (data persists in mongod).
const connectDB = (await import("../config/db.js")).default;
await connectDB();

const { seedDevCatalog } = await import("./devSeed.js");
const { products, categories } = await seedDevCatalog();
console.log(`🌱 Seeded ${products} products across ${categories} categories.`);

await mongoose.disconnect();

// server.js reads PORT/MONGO_URI (already set above), connects fresh, and listens.
await import("../server.js");

// Tear the mongod down when this process is asked to stop.
const shutdown = async () => {
  try {
    await mongoose.disconnect();
    await mongod.stop();
  } catch {
    /* already down */
  }
  process.exit(0);
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
