import { pgTable, text, serial, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const favoriteCities = pgTable("favorite_cities", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  cityName: text("city_name").notNull(),
  country: text("country").notNull(),
  lat: real("lat").notNull(),
  lon: real("lon").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertFavoriteCitySchema = createInsertSchema(favoriteCities).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type FavoriteCity = typeof favoriteCities.$inferSelect;
export type InsertFavoriteCity = z.infer<typeof insertFavoriteCitySchema>;
