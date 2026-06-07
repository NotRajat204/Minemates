import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const lfgPostsTable = pgTable("lfg_posts", {
  id: serial("id").primaryKey(),
  authorId: integer("author_id").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  gameMode: text("game_mode").notNull(),
  serverAddress: text("server_address"),
  maxPlayers: integer("max_players").notNull().default(4),
  currentPlayers: integer("current_players").notNull().default(1),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertLfgPostSchema = createInsertSchema(lfgPostsTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertLfgPost = z.infer<typeof insertLfgPostSchema>;
export type LfgPost = typeof lfgPostsTable.$inferSelect;
