import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const beatDetections = pgTable("beat_detections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  timestamp: real("timestamp").notNull(),
  confidence: real("confidence").notNull(),
  bpm: integer("bpm"),
  sessionId: varchar("session_id").notNull(),
});

export const insertBeatDetectionSchema = createInsertSchema(beatDetections).omit({
  id: true,
});

export type InsertBeatDetection = z.infer<typeof insertBeatDetectionSchema>;
export type BeatDetection = typeof beatDetections.$inferSelect;
