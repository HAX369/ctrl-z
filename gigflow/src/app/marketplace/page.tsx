import { db } from "@/lib/db";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function MarketplacePage({ searchParams }: { searchParams: { q?: string; city?: string; skill?: string; min?: string; max?: string } }) {
  const [profiles, users, skills, locations] = await Promise.all([
    db.profiles.all(),
    db.users.all(),
    import("../../../data/skills.json").then((m) => m.default as string[]),
    import("../../../data/locations.json").then((m) => m.default as string[]),
  ]);

  const q = (searchParams.q ?? "").toLowerCase();
  const city = searchParams.city ?? "";
  const skill = searchParams.skill ?? "";
  const min = Number(searchParams.min ?? "0");
  const max = Number(searchParams.max ?? "1000000");

  const filtered = profiles
    .map((p) => ({
      profile: p,
      user: users.find((u) => u.id === p.userId)!,
    }))
    .filter(({ profile, user }) =>
      (!q || profile.bio?.toLowerCase().includes(q) || profile.title?.toLowerCase().includes(q) || user.name.toLowerCase().includes(q)) &&
      (!city || user.location === city) &&
      (!skill || profile.skills.includes(skill)) &&
      (profile.hourlyRateINR ?? 0) >= min &&
      (profile.hourlyRateINR ?? 0) <= max
    );

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Find AI Freelancers</h1>
      <form className="grid md:grid-cols-6 gap-3">
        <input name="q" placeholder="Search..." className="rounded-md border border-black/10 px-3 py-2" defaultValue={searchParams.q ?? ""} />
        <select name="city" className="rounded-md border border-black/10 px-3 py-2" defaultValue={city}>
          <option value="">All India</option>
          {locations.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select name="skill" className="rounded-md border border-black/10 px-3 py-2" defaultValue={skill}>
          <option value="">All Skills</option>
          {skills.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input name="min" type="number" placeholder="Min ₹/hr" className="rounded-md border border-black/10 px-3 py-2" defaultValue={searchParams.min ?? ""} />
        <input name="max" type="number" placeholder="Max ₹/hr" className="rounded-md border border-black/10 px-3 py-2" defaultValue={searchParams.max ?? ""} />
        <button className="rounded-md bg-emerald-600 text-white px-3 py-2">Filter</button>
      </form>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.length === 0 && <p className="text-gray-500">No freelancers yet. Ask them to join!</p>}
        {filtered.map(({ profile, user }) => (
          <div key={profile.id} className="p-4 rounded-xl border border-black/10 bg-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">{user.name}</h3>
                <p className="text-sm text-gray-600">{profile.title}</p>
              </div>
              <div className="text-right">
                <div className="text-emerald-700 font-semibold">₹{profile.hourlyRateINR ?? 0}/hr</div>
                <div className="text-sm text-gray-500">{user.location ?? "India"}</div>
              </div>
            </div>
            <p className="text-sm text-gray-700 mt-2 line-clamp-3">{profile.bio}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {profile.skills.slice(0, 6).map((s) => (
                <span key={s} className="text-xs px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100">
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-4 flex justify-end">
              <Link href={`/profile/${profile.id}`} className="text-sm text-emerald-700 hover:underline">
                View Profile →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
