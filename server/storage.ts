import { db } from "./db";
import {
  summaries,
  type Summary,
} from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  getSummaries(): Promise<Summary[]>;
  createSummary(summary: Omit<Summary, "id" | "createdAt">): Promise<Summary>;
}

export class DatabaseStorage implements IStorage {
  async getSummaries(): Promise<Summary[]> {
    return await db.select().from(summaries).orderBy(desc(summaries.createdAt));
  }

  async createSummary(summary: Omit<Summary, "id" | "createdAt">): Promise<Summary> {
    const [inserted] = await db.insert(summaries).values(summary).returning();
    return inserted;
  }
}

export const storage = new DatabaseStorage();
