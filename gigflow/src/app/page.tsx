import Link from "next/link";
import Logo from "@/components/Logo";

export default function Home() {
  return (
    <section className="space-y-10">
      <div className="text-center max-w-3xl mx-auto">
        <div className="flex justify-center mb-4">
          <Logo size={40} />
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
          India’s first AI Freelancing Hub where talent meets technology
        </h1>
        <p className="mt-4 text-gray-600">
          Digitally transforming India’s gig future — connecting AI-skilled professionals with
          businesses seeking faster, smarter, and result‑driven solutions.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Link href="/login?role=client" className="px-4 py-3 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-center">
            I’m a Client
          </Link>
          <Link href="/join/freelancer" className="px-4 py-3 rounded-lg bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-50 text-center">
            Join as Freelancer
          </Link>
          <Link href="/join/guide" className="px-4 py-3 rounded-lg bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-50 text-center">
            Business Guide
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border border-black/5 bg-white shadow-sm">
          <h3 className="font-semibold text-gray-900">Transparent Agreements</h3>
          <p className="text-gray-600 text-sm mt-2">
            Every project gets a shared agreement with scope, milestones, INR budgets and
            documentation visible to both client and freelancer.
          </p>
        </div>
        <div className="p-6 rounded-2xl border border-black/5 bg-white shadow-sm">
          <h3 className="font-semibold text-gray-900">India-wide Talent</h3>
          <p className="text-gray-600 text-sm mt-2">
            Discover verified AI experts across all Indian cities with pricing in ₹.
          </p>
        </div>
        <div className="p-6 rounded-2xl border border-black/5 bg-white shadow-sm">
          <h3 className="font-semibold text-gray-900">Startup Guidance</h3>
          <p className="text-gray-600 text-sm mt-2">
            Get budget‑based guidance for your startup — recommended stack, roles and timelines.
          </p>
        </div>
      </div>
    </section>
  );
}
