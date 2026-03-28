"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { RiskTrend } from "@/lib/mock-data";
import { trendArrow } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  trend?: { direction: RiskTrend; text: string };
  accentColor?: string;
  delay?: number;
}

const trendColor: Record<RiskTrend, string> = {
  up: "text-hk-red-500",
  down: "text-hk-green-500",
  stable: "text-hk-yellow-500",
};

export default function KpiCard({
  label,
  value,
  icon,
  trend,
  accentColor,
  delay = 0,
}: KpiCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="win-panel relative overflow-hidden"
    >
      {/* Mini title bar */}
      <div
        className="win-titlebar flex items-center"
        style={{
          height: 20,
          padding: "0 6px",
          background: accentColor
            ? `linear-gradient(90deg, ${accentColor} 0%, ${accentColor}80 100%)`
            : undefined,
        }}
      >
        <span className="win-titlebar-text" style={{ fontSize: 10 }}>
          {label}
        </span>
      </div>

      {/* Body */}
      <div className="p-3 relative">
        {/* Icon top-right, very dim */}
        <div className="absolute top-2 right-2 text-hk-text-tertiary opacity-20">
          {icon}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: delay + 0.2 }}
          style={{ fontFamily: '"VT323", monospace', fontSize: 36 }}
          className="font-bold text-hk-text-primary leading-tight"
        >
          {value}
        </motion.p>

        {trend && (
          <p
            className={cn("mt-1", trendColor[trend.direction])}
            style={{ fontFamily: '"VT323", monospace', fontSize: 18 }}
          >
            {trendArrow(trend.direction)} {trend.text}
          </p>
        )}
      </div>
    </motion.div>
  );
}
