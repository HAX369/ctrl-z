import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { Agreement } from "@/lib/types";
import { randomUUID } from "node:crypto";

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  const { projectId, title, scope, deliverables, milestones, totalBudgetINR, documentation } = body as Omit<Agreement, "id" | "status" | "createdAt"> & {
    totalBudgetINR: number;
  };

  const [projects, agreements] = await Promise.all([db.projects.all(), db.agreements.all()]);
  const project = projects.find((p) => p.id === projectId);
  if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });

  const agreement: Agreement = {
    id: randomUUID(),
    projectId,
    clientId: project.clientId,
    freelancerId: project.freelancerId,
    title,
    scope,
    deliverables,
    milestones,
    totalBudgetINR,
    documentation,
    status: "draft",
    createdAt: new Date().toISOString(),
  };
  agreements.push(agreement);
  project.agreementId = agreement.id;
  await Promise.all([db.agreements.save(agreements), db.projects.save(projects)]);
  return NextResponse.json({ ok: true, agreement });
}
