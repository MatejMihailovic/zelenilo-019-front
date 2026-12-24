export function LogoMark({ className = "h-10 w-10" }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="8" fill="#16240F" />
      <path d="M7.5 24.5C7.5 14.5 13.5 7.8 25 7c0 11.5-6.7 17.5-16.6 17.5z" fill="#AECA59" />
      <path d="M8.5 23.5C12 18.5 16 14.5 21 11" fill="none" stroke="#16240F" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ tone = "light" }) {
  const nameColor = tone === "dark" ? "text-cream" : "text-forest-900";
  const tagColor = tone === "dark" ? "text-lime" : "text-forest-600";

  return (
    <span className="flex items-center gap-3">
      <LogoMark className={`h-10 w-10 rounded-lg ${tone === "dark" ? "ring-1 ring-cream/20" : ""}`} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-xl font-semibold tracking-tight ${nameColor}`}>Zelenilo</span>
        <span className={`mt-1 text-[0.62rem] font-bold uppercase tracking-[0.28em] ${tagColor}`}>
          Original 019
        </span>
      </span>
    </span>
  );
}
