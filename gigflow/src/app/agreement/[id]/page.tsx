import { db } from "@/lib/db";
import { notFound } from "next/navigation";

export default async function AgreementPage({ params }: { params: { id: string } }) {
  const [agreements, projects, users] = await Promise.all([db.agreements.all(), db.projects.all(), db.users.all()]);
  const agreement = agreements.find((a) => a.id === params.id);
  if (!agreement) notFound();
  const project = projects.find((p) => p.id === agreement.projectId)!;
  const client = users.find((u) => u.id === project.clientId)!;
  const freelancer = users.find((u) => u.id === project.freelancerId)!;

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">{agreement.title}</h1>
      <div className="text-sm text-gray-600">
        <div>Project: {project.title}</div>
        <div>Client: {client.name}</div>
        <div>Freelancer: {freelancer.name}</div>
        <div>Total Budget: ₹{agreement.totalBudgetINR}</div>
      </div>
      <div className="p-4 rounded-xl border border-black/10 bg-white">
        <h2 className="font-medium">Scope</h2>
        <p className="text-gray-700 mt-1 whitespace-pre-wrap">{agreement.scope}</p>
        <h2 className="font-medium mt-4">Deliverables</h2>
        <ul className="list-disc pl-6 text-gray-700">
          {agreement.deliverables.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
        <h2 className="font-medium mt-4">Milestones</h2>
        <ul className="list-disc pl-6 text-gray-700">
          {agreement.milestones.map((m, i) => (
            <li key={i}>
              {m.name} — ₹{m.amountINR}
            </li>
          ))}
        </ul>
        <h2 className="font-medium mt-4">Documentation</h2>
        <div className="text-gray-700 whitespace-pre-wrap">{agreement.documentation}</div>
      </div>
    </section>
  );
}
