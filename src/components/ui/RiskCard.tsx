"use client";

import { motion } from "framer-motion";
import { cn, severityColor, trendArrow, formatCurrency } from "@/lib/utils";
import type { Risk } from "@/lib/mock-data";
import Badge from "./Badge";
import Sparkline from "./Sparkline";

interface RiskCardProps {
  risk: Risk;
  index: number;
  onClick: () => void;
}

const trendColorMap = {
  up: "text-hk-red-500",
  down: "text-hk-green-500",
  stable: "text-hk-yellow-500",
};

const TITLEBAR_TINTS: Record<string, string> = {
  critical: "linear-gradient(90deg, #8B2020 0%, #4A1010 100%)",
  high:     "linear-gradient(90deg, #C47A3A 0%, #7A4A20 100%)",
  medium:   "linear-gradient(90deg, #8B7A20 0%, #4A4010 100%)",
  low:      "linear-gradient(90deg, #2A6B3A 0%, #1A4A25 100%)",
};

export default function RiskCard({ risk, index, onClick }: RiskCardProps) {
  const colors = severityColor(risk.severity);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      onClick={onClick}
      className={cn(
        "cursor-pointer",
        risk.severity === "critical" && "hk-pulse-critical"
      )}
      style={{
        border: "2px solid",
        borderColor: "#4A4A60 #0A0A15 #0A0A15 #4A4A60",
        background: "#161625",
      }}
    >
      {/* Tiny title bar tinted by severity */}
      <div
        style={{
          background: TITLEBAR_TINTS[risk.severity],
          height: 20,
          padding: "0 6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          userSelect: "none",
        }}
      >
        <span
          style={{
            fontFamily: '"Silkscreen", monospace',
            fontSize: 10,
            color: "#0D0D1A",
            fontWeight: 700,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {risk.name}
        </span>
        <Badge severity={risk.severity} size="sm" />
      </div>

      {/* Body */}
      <div className="p-3">
        <p
          style={{ fontFamily: '"VT323", monospace', fontSize: 22 }}
          className="font-semibold text-hk-text-primary"
        >
          {formatCurrency(risk.exposureValue)}
        </p>

        <div
          className={cn("mt-1", trendColorMap[risk.trend])}
          style={{ fontFamily: '"VT323", monospace', fontSize: 18 }}
        >
          {trendArrow(risk.trend)}{" "}
          {risk.trendDelta !== 0
            ? formatCurrency(Math.abs(risk.trendDelta))
            : "estável"}
        </div>

        <div className="mt-3">
          <Sparkline data={risk.sparkline} />
        </div>
      </div>
    </motion.div>
  );
}
