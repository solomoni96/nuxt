import "dotenv/config";
import { defineConfig } from "drizzle-kit";

if (!process.env.DB_URL) {
	throw new Error("DB_URL environment variable is not set");
}

export default defineConfig({
	out: "./lib/db/migrations",
	schema: "./lib/db/schema.ts",
	casing: "snake_case",
	dialect: "turso",
	dbCredentials: {
		url: process.env.DB_URL!,
		authToken: process.env.NODE_ENV === "development" ? undefined : process.env.TURSO_AUTH_TOKEN,
	},
});
