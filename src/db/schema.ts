import { pgTable, serial } from "drizzle-orm/pg-core";

export const bids = pgTable("rb_bids", {
  id: serial("id").primaryKey(),
});

