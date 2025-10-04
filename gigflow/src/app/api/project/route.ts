import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { Project } from "@/lib/types";
import { randomUUID } from "node:crypto";

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const { title, description, freelancerId, budgetINR } = body as {
    title: string;
    description: string;
    freelancerId: string; // userId of freelancer
    budgetINR: number;
  };
  const projects = await db.projects.all();
  const project: Project = {
    id: randomUUID(),
    title,
    description,
    clientId: user.id,
    freelancerId,
    budgetINR,
    status: "draft",
    createdAt: new Date().toISOString(),
  };
  projects.push(project);
  await db.projects.save(projects);
  return NextResponse.json({ ok: true, project });
}
