import { db } from "@/lib/db";
import { notFound } from "next/navigation";

export default async function ProfileDetailPage({ params }: { params: { id: string } }) {
  const [profiles, users] = await Promise.all([db.profiles.all(), db.users.all()]);
  const profile = profiles.find((p) => p.id === params.id);
  if (!profile) notFound();
  const user = users.find((u) => u.id === profile.userId)!;

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">{user.name}</h1>
        <p className="text-gray-600">{profile.title}</p>
      </div>
      <p className="text-gray-700">{profile.bio}</p>
      <div className="flex flex-wrap gap-2 mt-2">
        {profile.skills.map((s) => (
          <span key={s} className="text-xs px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-100">
            {s}
          </span>
        ))}
      </div>
      <div className="text-emerald-700 font-semibold mt-2">₹{profile.hourlyRateINR ?? 0}/hr</div>
    </section>
  );
}
