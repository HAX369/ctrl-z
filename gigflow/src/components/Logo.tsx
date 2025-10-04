export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2 select-none">
      <div
        className="rounded-lg"
        style={{
          width: size,
          height: size,
          background: "linear-gradient(135deg,#0ea5e9 0%,#22c55e 100%)",
          boxShadow: "0 6px 20px rgba(16,185,129,0.35)",
          mask: "polygon(50% 0, 65% 35%, 100% 40%, 70% 60%, 80% 100%, 50% 75%, 20% 100%, 30% 60%, 0 40%, 35% 35%)",
          WebkitMask: "polygon(50% 0, 65% 35%, 100% 40%, 70% 60%, 80% 100%, 50% 75%, 20% 100%, 30% 60%, 0 40%, 35% 35%)",
        }}
        aria-hidden
      />
      <span className="font-semibold tracking-tight text-xl">GigFlow</span>
    </div>
  );
}
