"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import AppShell from "@/components/layout/AppShell";
import AlertItem from "@/components/ui/AlertItem";
import Badge from "@/components/ui/Badge";
import { alerts, type RiskSeverity } from "@/lib/mock-data";

type FilterValue = RiskSeverity | "all";

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "critical", label: "Critico" },
  { value: "high", label: "Alto" },
  { value: "medium", label: "Medio" },
  { value: "low", label: "Baixo" },
];

function groupAlertsByDay(
  alertsList: typeof alerts
): { label: string; items: typeof alerts }[] {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const groups: Record<string, typeof alerts> = {};
  const order: string[] = [];

  for (const alert of alertsList) {
    const alertDate = new Date(alert.timestamp);
    const alertDay = new Date(
      alertDate.getFullYear(),
      alertDate.getMonth(),
      alertDate.getDate()
    );

    let label: string;
    if (alertDay.getTime() === today.getTime()) {
      label = "HOJE";
    } else if (alertDay.getTime() === yesterday.getTime()) {
      label = "ONTEM";
    } else {
      label = alertDay.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    }

    if (!groups[label]) {
      groups[label] = [];
      order.push(label);
    }
    groups[label].push(alert);
  }

  return order.map((label) => ({ label, items: groups[label] }));
}

export default function AlertsPage() {
  const router = useRouter();
  const [filter, setFilter] = useState<FilterValue>("all");

  const filtered = useMemo(
    () =>
      filter === "all"
        ? alerts
        : alerts.filter((a) => a.severity === filter),
    [filter]
  );

  const grouped = useMemo(() => groupAlertsByDay(filtered), [filtered]);

  return (
    <AppShell>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '16px',
          borderBottom: '2px solid #4A4A60',
          paddingBottom: '8px',
        }}>
          <h1 style={{
            fontFamily: 'Silkscreen, monospace',
            fontSize: '14px',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#D0D0DC',
          }}>
            ALERTAS
          </h1>

          {/* Filter dropdown - sunken select */}
          <div
            className="win-inset"
            style={{
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: '#0A0A15 #4A4A60 #4A4A60 #0A0A15',
              borderRadius: 0,
              background: '#0D0D1A',
            }}
          >
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as FilterValue)}
              style={{
                background: 'transparent',
                color: '#D0D0DC',
                fontFamily: 'VT323, monospace',
                fontSize: '16px',
                padding: '4px 24px 4px 8px',
                border: 'none',
                outline: 'none',
                cursor: 'pointer',
                borderRadius: 0,
                appearance: 'none',
                WebkitAppearance: 'none',
              }}
            >
              {FILTER_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} style={{ background: '#161625', color: '#D0D0DC' }}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Alert list - sunken panel */}
        <div
          className="win-inset"
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '12px',
            background: '#0D0D1A',
            borderWidth: '2px',
            borderStyle: 'solid',
            borderColor: '#0A0A15 #4A4A60 #4A4A60 #0A0A15',
            borderRadius: 0,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {grouped.map((group) => (
              <div key={group.label}>
                {/* Day header - section separator */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '10px',
                }}>
                  <span style={{
                    fontFamily: 'Silkscreen, monospace',
                    fontSize: '10px',
                    textTransform: 'uppercase',
                    color: '#555570',
                    letterSpacing: '0.1em',
                    whiteSpace: 'nowrap',
                  }}>
                    {group.label}
                  </span>
                  <div style={{
                    flex: 1,
                    height: '1px',
                    background: '#4A4A60',
                  }} />
                </div>

                {/* Alert items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {group.items.map((alert, i) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                    >
                      <AlertItem
                        alert={alert}
                        onClick={() =>
                          router.push(`/dashboard/risk/${alert.riskId}`)
                        }
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}

            {grouped.length === 0 && (
              <p style={{
                fontFamily: 'VT323, monospace',
                fontSize: '18px',
                color: '#555570',
                textAlign: 'center',
                padding: '48px 0',
              }}>
                Nenhum alerta encontrado para este filtro.
              </p>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
