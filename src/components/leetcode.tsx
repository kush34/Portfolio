"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { Badge } from "@/components/ui/badge";

interface Props {
  username?: string;
}

const stats = {
  totalSolved: 382,
  easySolved: 253,
  mediumSolved: 124,
  hardSolved: 5,
};

const chartData = [
  {
    name: "Easy",
    value: stats.easySolved,
    fill: "#22c55e",
  },
  {
    name: "Medium",
    value: stats.mediumSolved,
    fill: "#eab308",
  },
  {
    name: "Hard",
    value: stats.hardSolved,
    fill: "#ef4444",
  },
];

const chartConfig = {
  value: {
    label: "Solved",
  },
  Easy: {
    label: "Easy",  
    color: "#22c55e", // Tailwind green-500
  },
  Medium: {
    label: "Medium",
    color: "#eab308", // Tailwind yellow-500
  },
  Hard: {
    label: "Hard",
    color: "#ef4444", // Tailwind red-500
  },
} satisfies ChartConfig;

// animates 0 -> value the first time it scrolls into view
function Count({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const mv = useMotionValue(0);
  useEffect(() => {
    if (inView) animate(mv, value, { duration: 1.6, ease: "easeOut" });
  }, [inView, value, mv]);
  const text = useTransform(mv, (v) => Math.round(v).toLocaleString());
  return <motion.span ref={ref} className={className}>{text}</motion.span>;
}

export default function LeetCodeCard({}: Props) {
  return (
    <Card className="w-full min-w-0">
      <CardHeader className="pb-2">
        <CardTitle>LeetCode</CardTitle>
        <CardDescription>Problem Solving Progress</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center gap-8">
        <div className="relative w-full max-w-[260px]">
          <ChartContainer
            id="leetcode-progress"
            config={chartConfig}
            className="aspect-square w-full"
          >
            <RadialBarChart
              data={chartData}
              innerRadius="54%"
              outerRadius="92%"
              startAngle={90}
              endAngle={-270}
            >
              <PolarAngleAxis
                type="number"
                domain={[0, stats.totalSolved]}
                tick={false}
              />

              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />

              <RadialBar
                background
                dataKey="value"
                cornerRadius={10}
              />
            </RadialBarChart>
          </ChartContainer>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <Count value={stats.totalSolved} className="text-4xl font-bold" />
            <span className="text-sm text-muted-foreground">Solved</span>
          </div>
        </div>

        <div className="grid w-full grid-cols-3 gap-4">
          <div className="flex flex-col items-center gap-2">
            <Badge
              variant="secondary"
              className="bg-green-500/15 text-green-500 hover:bg-green-500/15"
            >
              Easy
            </Badge>

            <span className="text-2xl font-semibold">
              <Count value={stats.easySolved} />
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Badge
              variant="secondary"
              className="bg-yellow-500/15 text-yellow-500 hover:bg-yellow-500/15"
            >
              Medium
            </Badge>

            <span className="text-2xl font-semibold">
              <Count value={stats.mediumSolved} />
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Badge
              variant="secondary"
              className="bg-red-500/15 text-red-500 hover:bg-red-500/15"
            >
              Hard
            </Badge>

            <span className="text-2xl font-semibold">
              <Count value={stats.hardSolved} />
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
