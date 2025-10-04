import { NextRequest, NextResponse } from "next/server";
import { createUser, signIn } from "@/lib/auth";
import { UserRole } from "@/lib/types";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const { name, email, role, location } = body as { name: string; email: string; role: UserRole; location?: string };
  if (!name || !email || !role) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  const user = await createUser(name, email, role, location);
  await signIn(user);
  return NextResponse.json({ ok: true, user });
}
