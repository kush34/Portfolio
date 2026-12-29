import { Award } from "lucide-react";

export default function AwardBadge({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} certificate`}
      className="absolute left-4 top-4 z-10 flex items-center gap-1.5 overflow-hidden rounded-full border border-white/20 bg-black/45 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-black/65"
    >
      <Award className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
      {label}
    </a>
  );
}
