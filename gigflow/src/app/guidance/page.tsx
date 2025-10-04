"use client";
import { useState } from "react";

export default function GuidancePage() {
  const [budget, setBudget] = useState<number>(50000);
  const [plan, setPlan] = useState<string>("");

  function generatePlan(amount: number) {
    if (amount < 50000) {
      return "Start with a no-code MVP: Notion + Glide + basic AI chatbot via API. Hire 1 part-time AI freelancer for prompt/automation (₹800–1500/hr).";
    }
    if (amount < 200000) {
      return "Build an MVP: Next.js + hosted DB + OpenAI API + vector DB. Team: 1 full‑stack + 1 AI engineer. 6–8 weeks.";
    }
    return "Scale-up: Dedicated backend, RAG pipeline, analytics, CI/CD, observability. Team: 1 PM, 2 AI engineers, 1 full‑stack, part‑time designer. 10–16 weeks.";
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold">Startup Guidance</h1>
      <p className="text-gray-600 text-sm mt-1">Get a quick plan based on your budget.</p>

      <div className="mt-6 p-4 rounded-xl border border-black/10 bg-white">
        <label className="block text-sm mb-1">Your Budget (₹)</label>
        <input type="number" value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="w-full rounded-md border border-black/10 px-3 py-2" />
        <button className="mt-3 px-4 py-2 rounded-md bg-emerald-600 text-white" onClick={() => setPlan(generatePlan(budget))}>
          Generate Plan
        </button>
        {plan && <p className="mt-4 text-gray-700 text-sm">{plan}</p>}
      </div>
    </div>
  );
}
