import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";

import NpmDownloadsChart, { type DownloadDay } from "@/components/NpmDownloadsChart";
import { vsCodeDownloads } from "@/lib/vscodeDownloads";

async function NpmHistory({ name }: { name: string }) {
  let days: DownloadDay[] = [];
  try {
    const response = await fetch(
      `https://api.npmjs.org/downloads/range/last-month/${encodeURIComponent(name)}`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) }
    );

    if (response.ok) {
      const data = (await response.json()) as { downloads?: DownloadDay[] };
      days = data.downloads?.slice(-30) ?? [];
    }
  } catch {
    // Keep the case study available if npm is slow or offline.
  }

  return days.length ? (
    <NpmDownloadsChart days={days} />
  ) : (
    <p className="text-xs">Download history is temporarily unavailable.</p>
  );
}

async function MarketplaceTotal({ name }: { name: string }) {
  let total: number;
  try {
    total = await vsCodeDownloads(name);
  } catch {
    return <p className="text-xs">Marketplace download count is temporarily unavailable.</p>;
  }

  return (
    <div>
      <p className="text-2xl font-semibold tabular-nums text-foreground">
        {total.toLocaleString("en-US")}
      </p>
      <p className="text-xs">Lifetime Marketplace downloads</p>
    </div>
  );
}

export default function ProjectDownloads({
  name,
  source = "npm",
  title = "Downloads",
}: {
  name: string;
  source?: "npm" | "vscode";
  title?: string;
}) {
  const isMarketplace = source === "vscode";
  const href = isMarketplace
    ? `https://marketplace.visualstudio.com/items?itemName=${encodeURIComponent(name)}`
    : `https://www.npmjs.com/package/${name}`;

  return (
    <section className="space-y-3 border-t border-border pt-5" aria-labelledby={`downloads-${source}`}>
      <div className="flex items-center justify-between gap-3">
        <h2 id={`downloads-${source}`} className="font-semibold text-foreground">{title}</h2>
        <a href={href} className="inline-flex items-center gap-1 text-xs hover:text-foreground">
          {isMarketplace ? "Marketplace" : "npm"} <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>
      <Suspense fallback={<p className="text-xs">Loading download statistics…</p>}>
        {isMarketplace ? <MarketplaceTotal name={name} /> : <NpmHistory name={name} />}
      </Suspense>
    </section>
  );
}
