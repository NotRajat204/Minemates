import { pgTable, text, serial, integer, boolean, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const profilesTable = pgTable("profiles", {
  id: serial("id").primaryKey(),
  clerkId: text("clerk_id").notNull().unique(),
  username: text("username").notNull().unique(),
  displayName: text("display_name"),
  level: integer("level").notNull().default(1),
  xp: integer("xp").notNull().default(0),
  bio: text("bio"),
  color: text("color").notNull().default("#7B2FBE"),
  initials: text("initials").notNull().default("??"),
  rank: text("rank").notNull().default("Bronze"),
  rankColor: text("rank_color").notNull().default("#92400E"),
  country: text("country"),
  gameModes: text("game_modes").array().notNull().default([]),
  wins: integer("wins").notNull().default(0),
  losses: integer("losses").notNull().default(0),
  kills: integer("kills").notNull().default(0),
  deaths: integer("deaths").notNull().default(0),
  hoursPlayed: integer("hours_played").notNull().default(0),
  friendsCount: integer("friends_count").notNull().default(0),
  isOnline: boolean("is_online").notNull().default(true),
  lastSeen: timestamp("last_seen", { withTimezone: true }).notNull().defaultNow(),
  currentServer: text("current_server"),
  avatarUrl: text("avatar_url"),
  discordUsername: text("discord_username"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertProfileSchema = createInsertSchema(profilesTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type Profile = typeof profilesTable.$inferSelect;
