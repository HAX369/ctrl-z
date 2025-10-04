import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { FreelancerProfile } from "@/lib/types";
import { randomUUID } from "node:crypto";

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const { title, bio, hourlyRateINR, skills } = body as Partial<FreelancerProfile> & { skills?: string[] };

  const profiles = await db.profiles.all();
  let profile = profiles.find((p) => p.userId === user.id);
  if (!profile) {
    profile = {
      id: randomUUID(),
      userId: user.id,
      title,
      bio,
      hourlyRateINR,
      skills: skills ?? [],
      portfolio: [],
    };
    profiles.push(profile);
  } else {
    profile.title = title;
    profile.bio = bio;
    profile.hourlyRateINR = hourlyRateINR;
    profile.skills = skills ?? [];
  }
  await db.profiles.save(profiles);
  return NextResponse.json({ ok: true, profile });
}
