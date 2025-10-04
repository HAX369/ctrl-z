"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const navItems = [
  { href: "/marketplace", label: "Find Talent" },
  { href: "/guidance", label: "Startup Guidance" },
  { href: "/my", label: "My Account" },
];

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 bg-white/70 backdrop-blur border-b border-black/5">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" aria-label="GigFlow Home">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                "hover:text-emerald-600 transition-colors " +
                (pathname.startsWith(item.href) ? "text-emerald-600 font-medium" : "text-gray-700")
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login" className="px-3 py-1.5 text-sm rounded-md border border-emerald-200 text-emerald-700 hover:bg-emerald-50">
            Sign in
          </Link>
          <Link href="/join/freelancer" className="px-3 py-1.5 text-sm rounded-md bg-emerald-600 text-white hover:bg-emerald-700">
            Join as Freelancer
          </Link>
        </div>
      </div>
    </header>
  );
}
