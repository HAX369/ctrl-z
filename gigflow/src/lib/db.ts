import fs from "node:fs/promises";
import path from "node:path";
import { Agreement, FreelancerProfile, Project, Review, Session, User } from "./types";

const dataDir = path.join(process.cwd(), "data");

async function ensureFile(filePath: string, defaultJson: string = "[]") {
  try {
    await fs.access(filePath);
  } catch {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, defaultJson, "utf8");
  }
}

async function readJson<T>(fileName: string): Promise<T> {
  const filePath = path.join(dataDir, fileName);
  await ensureFile(filePath);
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw) as T;
}

async function writeJson<T>(fileName: string, data: T): Promise<void> {
  const filePath = path.join(dataDir, fileName);
  await ensureFile(filePath);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

export const db = {
  // Collections
  users: {
    async all(): Promise<User[]> {
      return readJson<User[]>("users.json");
    },
    async save(items: User[]): Promise<void> {
      return writeJson("users.json", items);
    },
  },
  profiles: {
    async all(): Promise<FreelancerProfile[]> {
      return readJson<FreelancerProfile[]>("profiles.json");
    },
    async save(items: FreelancerProfile[]): Promise<void> {
      return writeJson("profiles.json", items);
    },
  },
  projects: {
    async all(): Promise<Project[]> {
      return readJson<Project[]>("projects.json");
    },
    async save(items: Project[]): Promise<void> {
      return writeJson("projects.json", items);
    },
  },
  agreements: {
    async all(): Promise<Agreement[]> {
      return readJson<Agreement[]>("agreements.json");
    },
    async save(items: Agreement[]): Promise<void> {
      return writeJson("agreements.json", items);
    },
  },
  reviews: {
    async all(): Promise<Review[]> {
      return readJson<Review[]>("reviews.json");
    },
    async save(items: Review[]): Promise<void> {
      return writeJson("reviews.json", items);
    },
  },
  sessions: {
    async all(): Promise<Session[]> {
      return readJson<Session[]>("sessions.json");
    },
    async save(items: Session[]): Promise<void> {
      return writeJson("sessions.json", items);
    },
  },
};
