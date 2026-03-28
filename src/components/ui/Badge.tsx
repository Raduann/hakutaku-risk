"use client";

import { cn } from "@/lib/utils";
import type { RiskSeverity } from "@/lib/mock-data";

const SEVERITY_LABELS: Record<RiskSeverity, string> = {
  critical: "CRÍTICO",
  high: "ALTO",
  medium: "MÉDIO",
  low: "BAIXO",
};

const SEVERITY_STYLES: Record<RiskSeverity, { bg: string; text: string; border: string }> = {
  critical: { bg: "#1F0A0A", text: "#C44040", border: "#0A0A15 #4A4A60 #4A4A60 #0A0A15" },
  high:     { bg: "#2A1A0A", text: "#C47A3A", border: "#0A0A15 #4A4A60 #4A4A60 #0A0A15" },
  medium:   { bg: "#1F1A08", text: "#C4A832", border: "#0A0A15 #4A4A60 #4A4A60 #0A0A15" },
  low:      { bg: "#0A1F10", text: "#5A9E6F", border: "#0A0A15 #4A4A60 #4A4A60 #0A0A15" },
};

interface BadgeProps {
  severity: RiskSeverity;
  size?: "sm" | "md";
}

export default function Badge({ severity, size = "sm" }: BadgeProps) {
  const styles = SEVERITY_STYLES[severity];

  return (
    <span
      className={cn(
        "inline-flex items-center uppercase tracking-[0.05em]",
        size === "sm" && "px-1.5 py-0.5",
        size === "md" && "px-2 py-1"
      )}
      style={{
        fontFamily: '"Silkscreen", monospace',
        fontSize: size === "sm" ? "10px" : "12px",
        lineHeight: 1.2,
        background: styles.bg,
        color: styles.text,
        border: "2px solid",
        borderColor: styles.border,
        borderRadius: 0,
      }}
    >
      {SEVERITY_LABELS[severity]}
    </span>
  );
}
