import { integer, numeric, pgTable, serial, varchar } from "drizzle-orm/pg-core";

export const product = pgTable("product", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 256 }).notNull(),
  price: numeric("price", { mode: "number" }).notNull(),
  description: varchar("description", { length: 256 })
})