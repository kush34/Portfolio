import NpmDownloadsChart, { type DownloadDay } from "@/components/NpmDownloadsChart";

export default async function CliDownloads() {
  let days: DownloadDay[] = [];
  try {
    const response = await fetch("https://api.npmjs.org/downloads/range/last-month/eniloop", {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (response.ok) {
      const data = (await response.json()) as { downloads: DownloadDay[] };
      days = data.downloads?.slice(-30) ?? [];
    }
  } catch {
    // Keep the case study available if npm is slow or offline.
  }

  return days.length ? (
    <NpmDownloadsChart days={days} />
  ) : (
    <p className="text-xs text-muted-foreground">Download history is temporarily unavailable.</p>
  );
}
