import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function MyAccountPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [profiles, projects] = await Promise.all([db.profiles.all(), db.projects.all()]);
  const myProfile = profiles.find((p) => p.userId === user.id);
  const myProjects = projects.filter((p) => p.clientId === user.id || p.freelancerId === user.id);

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">My Account</h1>
        {user.role === "freelancer" && (
          <Link href="/profile/edit" className="px-3 py-2 rounded-md bg-emerald-600 text-white text-sm">
            Edit Profile
          </Link>
        )}
      </div>

      <div className="p-4 rounded-xl border border-black/10 bg-white">
        <h2 className="font-medium">Profile</h2>
        {myProfile ? (
          <div className="text-sm text-gray-700 mt-2">
            <div>Title: {myProfile.title ?? "—"}</div>
            <div>Rate: ₹{myProfile.hourlyRateINR ?? 0}/hr</div>
            <div>Skills: {myProfile.skills.join(", ") || "—"}</div>
          </div>
        ) : (
          <div className="text-sm text-gray-600 mt-2">No profile yet.</div>
        )}
      </div>

      <div className="p-4 rounded-xl border border-black/10 bg-white">
        <h2 className="font-medium">Projects</h2>
        {myProjects.length === 0 ? (
          <p className="text-sm text-gray-600 mt-2">No projects yet.</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {myProjects.map((p) => (
              <li key={p.id} className="text-sm text-gray-700 flex items-center justify-between">
                <span>
                  {p.title} — <span className="text-gray-500">₹{p.budgetINR}</span>
                </span>
                {p.agreementId ? (
                  <Link href={`/agreement/${p.agreementId}`} className="text-emerald-700 hover:underline">
                    View Agreement
                  </Link>
                ) : (
                  <span className="text-gray-400">No agreement</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
