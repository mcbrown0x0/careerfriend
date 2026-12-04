import { siteConfig } from "@/config/site";

export function Signature({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-block -rotate-2 ${className}`}>
      <p className="font-hand text-5xl font-bold leading-none text-forest sm:text-6xl">
        <span aria-hidden="true">— </span>
        {siteConfig.name}
      </p>
      <svg viewBox="0 0 160 14" fill="none" aria-hidden="true" className="mt-1 h-3 w-32 text-peach-deep">
        <path d="M3 9c30-8 60-8 90-3s46 3 64-2" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
