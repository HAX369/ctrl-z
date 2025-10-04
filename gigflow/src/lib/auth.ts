import { cookies } from "next/headers";
import { randomUUID } from "node:crypto";
import { db } from "./db";
import { Session, User, UserRole } from "./types";

export async function createUser(name: string, email: string, role: UserRole, location?: string): Promise<User> {
  const users = await db.users.all();
  const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) return existing;
  const user: User = {
    id: randomUUID(),
    role,
    email,
    name,
    location,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  await db.users.save(users);
  return user;
}

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("gf_session")?.value;
  if (!sessionId) return null;
  const [sessions, users] = await Promise.all([db.sessions.all(), db.users.all()]);
  const session = sessions.find(s => s.id === sessionId);
  if (!session) return null;
  return users.find(u => u.id === session.userId) ?? null;
}

export async function signIn(user: User): Promise<void> {
  const cookieStore = await cookies();
  const sessions = await db.sessions.all();
  const session: Session = { id: randomUUID(), userId: user.id, createdAt: new Date().toISOString() };
  sessions.push(session);
  await db.sessions.save(sessions);
  cookieStore.set("gf_session", session.id, { httpOnly: true, path: "/" });
}

export async function signOut(): Promise<void> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("gf_session")?.value;
  if (!sessionId) return;
  const sessions = await db.sessions.all();
  const idx = sessions.findIndex(s => s.id === sessionId);
  if (idx >= 0) {
    sessions.splice(idx, 1);
    await db.sessions.save(sessions);
  }
  cookieStore.delete("gf_session");
}
