"use client";

import { Area, AreaChart, CartesianGrid, XAxis, Tooltip } from "recharts";
import { ChartContainer } from "@/components/ui/chart";

export type DownloadDay = { day: string; downloads: number };

const chartConfig = {
  downloads: { label: "Downloads", color: "var(--foreground)" },
};

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function formatDate(day: string) {
  return dateFormat.format(new Date(day));
}

export default function NpmDownloadsChart({ days }: { days: DownloadDay[] }) {
  const total = days.reduce((sum, day) => sum + day.downloads, 0);

  return (
    <div>
      <p className="text-2xl font-semibold tabular-nums text-foreground">
        {total.toLocaleString("en-US")}
      </p>
      <p className="text-xs text-muted-foreground">Downloads in the last 30 days</p>
      <ChartContainer
        config={chartConfig}
        className="mt-3 h-28 w-full"
        initialDimension={{ width: 240, height: 112 }}
      >
        <AreaChart data={days} margin={{ left: 2, right: 2, top: 6, bottom: 2 }} accessibilityLayer>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="day" tickFormatter={formatDate} tick={false} axisLine={false} tickLine={false} hide />
          <Tooltip
            labelFormatter={(day) => formatDate(String(day))}
            formatter={(value) => [value, "Downloads"]}
            contentStyle={{
              background: "var(--popover)",
              color: "var(--popover-foreground)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              fontSize: 12,
            }}
            itemStyle={{ color: "var(--popover-foreground)" }}
          />
          <Area type="monotone" dataKey="downloads" stroke="var(--color-downloads)" fill="var(--color-downloads)" fillOpacity={0.12} strokeWidth={1.5} isAnimationActive={false} />
        </AreaChart>
      </ChartContainer>
      <div className="flex justify-between gap-2 text-xs text-muted-foreground">
        <time dateTime={days[0].day}>{formatDate(days[0].day)}</time>
        <time dateTime={days[days.length - 1].day}>{formatDate(days[days.length - 1].day)}</time>
      </div>
    </div>
  );
}
