"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";

function LoginForm() {
  const search = useSearchParams();
  const router = useRouter();
  const [role, setRole] = useState<string>(search.get("role") ?? "client");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const roles = [
    { value: "client", label: "Client" },
    { value: "freelancer", label: "Freelancer" },
    { value: "guide", label: "Business Guide" },
  ];

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, role, location }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return alert(data.error || "Login failed");
    if (role === "freelancer") router.push("/my");
    else if (role === "client") router.push("/marketplace");
    else router.push("/guidance");
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <p className="text-gray-600 text-sm mt-1">Choose your role and continue.</p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div className="grid grid-cols-3 gap-2">
          {roles.map((r) => (
            <button
              type="button"
              key={r.value}
              onClick={() => setRole(r.value)}
              className={`px-3 py-2 rounded-md border text-sm ${role === r.value ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-gray-700 border-black/10"}`}
            >
              {r.label}
            </button>
          ))}
        </div>
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-md border border-black/10 px-3 py-2" required />
        </div>
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-md border border-black/10 px-3 py-2" required />
        </div>
        <div>
          <label className="block text-sm mb-1">Location (City)</label>
          <input value={location} onChange={(e) => setLocation(e.target.value)} className="w-full rounded-md border border-black/10 px-3 py-2" placeholder="e.g., Bengaluru" />
        </div>
        <button disabled={loading} className="w-full px-4 py-2 rounded-md bg-emerald-600 text-white hover:bg-emerald-700">
          {loading ? "Signing in..." : "Continue"}
        </button>
      </form>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
