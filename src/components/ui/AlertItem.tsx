"use client";

import { cn, severityColor } from "@/lib/utils";
import type { RiskSeverity } from "@/lib/mock-data";

export interface Alert {
  id: string;
  riskId: string;
  severity: RiskSeverity;
  title: string;
  description: string;
  timestamp: string;
  metadata?: string;
  read: boolean;
}

interface AlertItemProps {
  alert: Alert;
  onClick?: () => void;
}

const SEVERITY_DOT_COLORS: Record<RiskSeverity, string> = {
  critical: "#C44040",
  high: "#C47A3A",
  medium: "#C4A832",
  low: "#5A9E6F",
};

export default function AlertItem({ alert, onClick }: AlertItemProps) {
  const isMajor = alert.severity === "critical" || alert.severity === "high";

  return (
    <div
      onClick={onClick}
      className={cn(
        "flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors",
        "hover:bg-hk-bg-tertiary/50"
      )}
      style={{
        borderLeft: !alert.read ? "3px solid #C47A3A" : "3px solid transparent",
        borderBottom: "1px solid #0A0A15",
        background: !alert.read ? "rgba(196, 122, 58, 0.04)" : undefined,
      }}
    >
      {/* Timestamp in pixel font */}
      <span
        style={{
          fontFamily: '"Silkscreen", monospace',
          fontSize: 10,
        }}
        className="text-hk-text-tertiary whitespace-nowrap pt-0.5"
      >
        {alert.timestamp}
      </span>

      {/* Severity dot */}
      <span
        className="pt-1 shrink-0"
        style={{
          color: SEVERITY_DOT_COLORS[alert.severity],
          fontSize: 14,
        }}
      >
        {isMajor ? "\u25A0" : "\u25A1"}
      </span>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <p
          style={{ fontFamily: '"Silkscreen", monospace', fontSize: 11 }}
          className="font-semibold text-hk-text-primary leading-snug truncate"
        >
          {alert.title}
        </p>
        <p
          style={{ fontFamily: '"VT323", monospace', fontSize: 18 }}
          className="text-hk-text-secondary mt-0.5 leading-tight"
        >
          {alert.description}
        </p>
        {alert.metadata && (
          <p
            style={{ fontFamily: '"VT323", monospace', fontSize: 16 }}
            className="text-hk-text-tertiary mt-1"
          >
            {alert.metadata}
          </p>
        )}
      </div>
    </div>
  );
}
