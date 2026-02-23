import { pgTable, text, serial, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const summaries = pgTable("summaries", {
  id: serial("id").primaryKey(),
  originalText: text("original_text").notNull(),
  summaryText: text("summary_text").notNull(),
  keyPoints: jsonb("key_points").$type<string[]>().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertSummarySchema = createInsertSchema(summaries).pick({
  originalText: true,
});

export type InsertSummary = z.infer<typeof insertSummarySchema>;
export type Summary = typeof summaries.$inferSelect;

export type CreateSummaryRequest = InsertSummary;
export type SummaryResponse = Summary;
export type SummariesListResponse = Summary[];