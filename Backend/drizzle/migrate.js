import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { categorydb } from "./index.js";

import dotenv from "dotenv";
dotenv.config();

// This will automatically run needed migrations on the database
migrate(categorydb, { migrationsFolder: "./drizzle/migrations" });
