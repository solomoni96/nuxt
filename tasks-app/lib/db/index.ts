import "dotenv/config";
import { drizzle } from "drizzle-orm/libsql/node";
import * as schema from "./schema";

const db = drizzle({
	connection: {
		url: process.env.DB_URL || "file:./data/sqlite.db",
		authToken: process.env.NODE_ENV === "development" ? undefined : process.env.DB_AUTH_TOKEN,
	},
	casing: "snake_case",
	schema,
});

export default db;
