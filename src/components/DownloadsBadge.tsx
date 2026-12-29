"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";

const fmt = new Intl.NumberFormat("en-US");
const CACHE_KEY = (name: string) => `downloads:v2:${name}`;
const TTL_MS = 6 * 60 * 60 * 1000;
const TIMEOUT_MS = 8000;

export default function DownloadsBadge({
  name,
  source = "npm",
}: {
  name: string;
  source?: "npm" | "vscode";
}) {
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    try {
      const cached = JSON.parse(
        localStorage.getItem(CACHE_KEY(`${source}:${name}`)) ?? "null"
      );
      if (typeof cached?.total === "number" && Date.now() - cached.at < TTL_MS) {
        setTotal(cached.total);
      }
    } catch {}

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    fetch(
      `/api/downloads?pkg=${encodeURIComponent(name)}&source=${source}`,
      {
        signal: ctrl.signal,
      }
    )
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(({ total }: { total: number }) => {
        if (cancelled) return;
        setTotal(total);
        localStorage.setItem(
          CACHE_KEY(`${source}:${name}`),
          JSON.stringify({ total, at: Date.now() })
        );
      })
      .catch(() => {})
      .finally(() => clearTimeout(timer));

    return () => {
      cancelled = true;
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [name, source]);

  return (
    <a
      href={
        source === "vscode"
          ? `https://marketplace.visualstudio.com/items?itemName=${name}`
          : `https://www.npmjs.com/package/${name}`
      }
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        source === "vscode"
          ? `Lifetime downloads for ${name} on the VS Code Marketplace`
          : `Lifetime downloads for ${name}`
      }
      className="absolute right-4 top-4 z-10 flex items-center gap-1.5 overflow-hidden rounded-full border border-white/20 bg-black/45 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-black/65 tabular-nums"
    >
      {total === null ? (
        <span className="block h-4 w-12 animate-pulse rounded bg-white/30" />
      ) : (
        <>
          <Download className="h-3.5 w-3.5 text-amber-300" />
          {fmt.format(total)}
        </>
      )}
    </a>
  );
}
