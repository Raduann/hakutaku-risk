"use client";

import { cn, trendArrow } from "@/lib/utils";
import type { RiskTrend } from "@/lib/mock-data";

interface MacroIndicator {
  name: string;
  value: string;
  trend: RiskTrend;
  delta: string;
}

interface MacroCardProps {
  indicator: MacroIndicator;
}

const trendColor: Record<RiskTrend, string> = {
  up: "text-hk-red-500",
  down: "text-hk-green-500",
  stable: "text-hk-yellow-500",
};

export default function MacroCard({ indicator }: MacroCardProps) {
  return (
    <div
      className="win-panel p-3"
    >
      <p
        style={{
          fontFamily: '"Silkscreen", monospace',
          fontSize: 10,
        }}
        className="uppercase text-hk-text-secondary tracking-[0.1em]"
      >
        {indicator.name}
      </p>
      <p
        style={{
          fontFamily: '"VT323", monospace',
          fontSize: 24,
        }}
        className="font-bold text-hk-text-primary mt-1 leading-tight"
      >
        {indicator.value}
      </p>
      <p
        className={cn("mt-1", trendColor[indicator.trend])}
        style={{
          fontFamily: '"VT323", monospace',
          fontSize: 18,
        }}
      >
        {trendArrow(indicator.trend)} {indicator.delta}
      </p>
    </div>
  );
}
