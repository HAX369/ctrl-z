"use client";
import { useEffect, useState } from "react";

export default function EditProfilePage() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({ title: "", bio: "", hourlyRateINR: 0, skills: "" });

  useEffect(() => {
    // For MVP this page only saves with a POST; we'll not prefetch
    setLoading(false);
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      title: profile.title,
      bio: profile.bio,
      hourlyRateINR: Number(profile.hourlyRateINR),
      skills: profile.skills.split(",").map((s) => s.trim()).filter(Boolean),
    };
    const res = await fetch("/api/profile", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (!res.ok) return alert("Failed to save profile");
    alert("Profile saved");
  }

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold">Edit Profile</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm mb-1">Title</label>
          <input value={profile.title} onChange={(e) => setProfile({ ...profile, title: e.target.value })} className="w-full rounded-md border border-black/10 px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm mb-1">About</label>
          <textarea value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} className="w-full rounded-md border border-black/10 px-3 py-2" rows={5} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm mb-1">Hourly Rate (₹)</label>
            <input type="number" value={profile.hourlyRateINR} onChange={(e) => setProfile({ ...profile, hourlyRateINR: Number(e.target.value) })} className="w-full rounded-md border border-black/10 px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm mb-1">Skills (comma separated)</label>
            <input value={profile.skills} onChange={(e) => setProfile({ ...profile, skills: e.target.value })} className="w-full rounded-md border border-black/10 px-3 py-2" />
          </div>
        </div>
        <button className="px-4 py-2 rounded-md bg-emerald-600 text-white">Save</button>
      </form>
    </div>
  );
}
