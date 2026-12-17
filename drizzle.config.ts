import { defineConfig } from "drizzle-kit";

// `drizzle-kit generate` only reads the schema and does not need a database
// connection, so DATABASE_URL is optional here. Commands that talk to the
// database (e.g. `drizzle-kit push`) still require it to be set.
const databaseUrl = process.env.DATABASE_URL;

export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  ...(databaseUrl ? { dbCredentials: { url: databaseUrl } } : {}),
});
