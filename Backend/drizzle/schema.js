import { sql } from "drizzle-orm";
import { integer, text } from "drizzle-orm/gel-core";
import { sqliteTable } from "drizzle-orm/sqlite-core";

export const CategoryTable = sqliteTable("category", {
  CategoryId: integer("id").primaryKey({ autoIncrement: true }), // ASK FOR UUID
  CategoryName: text("name").notNull().unique(),
});

export const ItemsTable = sqliteTable("items", {
  ItemId: integer("id").primaryKey({ autoIncrement: 1 }),
  ItemName: text("name").notNull().unique(),
  ItemURL: text("URL").notNull().unique(),
  CategoryId: integer("category_id")
    .notNull()
    .references(() => CategoryTable.CategoryId),    // ON DELETE ??
});
