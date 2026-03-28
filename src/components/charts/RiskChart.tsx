"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

interface RiskChartProps {
  data: { date: string; value: number }[];
  color?: string;
}

export default function RiskChart({ data, color = "#F97316" }: RiskChartProps) {
  const formatYAxis = (value: number) => {
    if (value >= 1_000_000_00) return `R$ ${(value / 1_000_000_00).toFixed(1)}M`;
    if (value >= 1_000_00) return `R$ ${(value / 1_000_00).toFixed(0)}K`;
    return `R$ ${(value / 100).toFixed(0)}`;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>

        <XAxis
          dataKey="date"
          tick={{ fill: "#6B7280", fontSize: 11, fontFamily: "JetBrains Mono, monospace" }}
          tickLine={false}
          axisLine={false}
        />

        <YAxis
          tickFormatter={formatYAxis}
          tick={{ fill: "#6B7280", fontSize: 11, fontFamily: "JetBrains Mono, monospace" }}
          tickLine={false}
          axisLine={false}
          width={64}
        />

        <Tooltip
          contentStyle={{
            backgroundColor: "#1A2332",
            border: `1px solid ${color}`,
            borderRadius: 4,
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 12,
          }}
          labelStyle={{ color: "#E5E7EB" }}
          itemStyle={{ color: "#F3F4F6" }}
          formatter={(value: unknown) => [`R$ ${(Number(value) / 100).toFixed(2)}`, "Valor"]}
        />

        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          fill="url(#riskGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
