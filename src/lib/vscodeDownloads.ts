const MARKETPLACE = "https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery";

export async function vsCodeDownloads(name: string) {
  const response = await fetch(MARKETPLACE, {
    method: "POST",
    headers: {
      "User-Agent": "portfolio-downloads",
      "Content-Type": "application/json",
      Accept: "application/json;api-version=7.2-preview.1",
    },
    body: JSON.stringify({
      filters: [
        {
          criteria: [{ filterType: 7, value: name }],
          pageNumber: 1,
          pageSize: 1,
        },
      ],
      assetTypes: [],
      flags: 914,
    }),
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) throw new Error(`Marketplace returned ${response.status}`);

  const stats = (await response.json()).results?.[0]?.extensions?.[0]?.statistics as
    | { statisticName: string; value: number }[]
    | undefined;
  const total = stats?.find(({ statisticName }) => statisticName === "downloadCount")?.value;
  if (typeof total !== "number") throw new Error(`Marketplace download count unavailable for ${name}`);

  return total;
}
