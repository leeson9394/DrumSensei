import { type BeatDetection, type InsertBeatDetection } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  addBeatDetection(beat: InsertBeatDetection): Promise<BeatDetection>;
  getBeatDetectionsBySession(sessionId: string): Promise<BeatDetection[]>;
}

export class MemStorage implements IStorage {
  private beatDetections: Map<string, BeatDetection>;

  constructor() {
    this.beatDetections = new Map();
  }

  async addBeatDetection(insertBeat: InsertBeatDetection): Promise<BeatDetection> {
    const id = randomUUID();
    const beat: BeatDetection = { ...insertBeat, id };
    this.beatDetections.set(id, beat);
    return beat;
  }

  async getBeatDetectionsBySession(sessionId: string): Promise<BeatDetection[]> {
    return Array.from(this.beatDetections.values()).filter(
      (beat) => beat.sessionId === sessionId,
    );
  }
}

export const storage = new MemStorage();
