"use client";

import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  TrendingUp,
  Percent,
  Shield,
  DollarSign,
} from "lucide-react";

import AppShell from "@/components/layout/AppShell";
import KpiCard from "@/components/ui/KpiCard";
import Badge from "@/components/ui/Badge";
import { risks } from "@/lib/mock-data";
import {
  formatCurrencyFull,
  formatCurrency,
  formatDate,
  formatTime,
  trendArrow,
} from "@/lib/utils";

/* ---------- simple inline chart component ---------- */
function RiskChart({ data }: { data: { date: string; value: number }[] }) {
  if (!data.length) return null;

  const values = data.map((d) => d.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;

  const w = 600;
  const h = 160;
  const padX = 0;
  const padY = 12;

  const points = data.map((d, i) => {
    const x = padX + (i / (data.length - 1)) * (w - padX * 2);
    const y = padY + (1 - (d.value - min) / range) * (h - padY * 2);
    return `${x},${y}`;
  });

  const polyline = points.join(" ");
  const areaPoints = `${padX},${h} ${polyline} ${w - padX},${h}`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-40" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C47A3A" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#C47A3A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill="url(#chartGrad)" />
      <polyline
        points={polyline}
        fill="none"
        stroke="#C47A3A"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/* ---------- control status badge ---------- */
function ControlStatusBadge({ status }: { status: "active" | "pending" | "inactive" }) {
  const map = {
    active: { label: "ATIVO", bg: '#1A2E1F', color: '#5A9E6F', border: 'rgba(90,158,111,0.2)' },
    pending: { label: "PENDENTE", bg: '#2E2A1A', color: '#C4A832', border: 'rgba(196,168,50,0.2)' },
    inactive: { label: "INATIVO", bg: '#2E1A1A', color: '#C44040', border: 'rgba(196,64,64,0.2)' },
  };
  const { label, bg, color, border } = map[status];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        fontFamily: 'VT323, monospace',
        fontSize: 14,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        padding: '2px 8px',
        background: bg,
        color: color,
        border: `1px solid ${border}`,
        borderRadius: 0,
      }}
    >
      {label}
    </span>
  );
}

/* ---------- page ---------- */
export default function RiskDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const risk = risks.find((r) => r.id === id);

  if (!risk) {
    return (
      <AppShell>
        <p style={{ fontFamily: 'VT323, monospace', color: '#8888A0' }}>Risco nao encontrado.</p>
      </AppShell>
    );
  }

  const estimatedImpact = Math.round(
    (risk.exposureValue * risk.probability) / 100
  );

  const categoryLabels: Record<string, string> = {
    financial: "Financeiro",
    macro: "Macro",
    operational: "Operacional",
    regulatory: "Regulatorio",
  };

  const lastSource = risk.sources[0];

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="space-y-8"
      >
        {/* Back */}
        <button
          onClick={() => router.push("/dashboard")}
          className="win-btn flex items-center gap-2 cursor-pointer"
          style={{
            fontFamily: 'Silkscreen, monospace',
            fontSize: 12,
            color: '#8888A0',
            background: '#1E1E30',
            border: '2px solid',
            borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
            padding: '4px 12px',
            borderRadius: 0,
          }}
        >
          <ArrowLeft size={14} />
          VOLTAR
        </button>

        {/* Header - Windows titlebar style */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="win-titlebar flex items-center justify-between px-3 py-2"
          style={{
            background: 'linear-gradient(90deg, #1A1A35, #2A2A50, #1A1A35)',
            border: '2px solid',
            borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
          }}
        >
          <h1
            style={{
              fontFamily: 'Silkscreen, monospace',
              fontSize: 16,
              fontWeight: 'bold',
              color: '#D0D0DC',
            }}
          >
            {risk.name}
          </h1>
          <Badge severity={risk.severity} size="md" />
        </motion.div>

        {/* Metadata */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="-mt-4"
          style={{
            fontFamily: 'VT323, monospace',
            fontSize: 16,
            color: '#8888A0',
          }}
        >
          Categoria: {categoryLabels[risk.category] ?? risk.category} |
          Ultima atualizacao: {lastSource ? `${formatDate(lastSource.lastSync)} ${formatTime(lastSource.lastSync)}` : "\u2014"}
        </motion.p>

        {/* KPI cards 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <KpiCard
            label="VALOR EXPOSTO"
            value={formatCurrencyFull(risk.exposureValue)}
            icon={<DollarSign size={28} />}
            trend={{
              direction: risk.trend,
              text: `${trendArrow(risk.trend)} ${formatCurrency(Math.abs(risk.trendDelta))}`,
            }}
            delay={0.2}
          />
          <KpiCard
            label="PROBABILIDADE"
            value={`${risk.probability}%`}
            icon={<Percent size={28} />}
            delay={0.25}
          />
          <KpiCard
            label="RISCO RESIDUAL"
            value={formatCurrencyFull(risk.residualValue)}
            icon={<Shield size={28} />}
            trend={{ direction: "stable", text: "Apos controles" }}
            delay={0.3}
          />
          <KpiCard
            label="IMPACTO ESTIMADO"
            value={formatCurrencyFull(estimatedImpact)}
            icon={<TrendingUp size={28} />}
            trend={{ direction: "stable", text: "Prob x Exposicao" }}
            delay={0.35}
          />
        </div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <div className="mb-3">
            <h2
              style={{
                fontFamily: 'Silkscreen, monospace',
                fontSize: 14,
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#D0D0DC',
              }}
            >
              EVOLUCAO (30 DIAS)
            </h2>
            <div
              className="mt-2"
              style={{
                height: 2,
                background: '#0A0A15',
                borderBottom: '1px solid #4A4A60',
              }}
            />
          </div>
          <div
            className="win-inset p-4"
            style={{
              background: '#0A0A15',
              border: '2px solid',
              borderColor: '#0A0A15 #4A4A60 #4A4A60 #0A0A15',
              borderRadius: 0,
            }}
          >
            <RiskChart data={risk.history} />
          </div>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <div className="mb-3">
            <h2
              style={{
                fontFamily: 'Silkscreen, monospace',
                fontSize: 14,
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#D0D0DC',
              }}
            >
              CONTROLES ATIVOS
            </h2>
            <div
              className="mt-2"
              style={{
                height: 2,
                background: '#0A0A15',
                borderBottom: '1px solid #4A4A60',
              }}
            />
          </div>
          <div
            className="win-panel"
            style={{
              background: '#161625',
              border: '2px solid',
              borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
              borderRadius: 0,
              padding: '4px',
            }}
          >
            {risk.controls.map((ctrl, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: 0.5 + i * 0.05 }}
                className="flex items-center justify-between p-3"
                style={{
                  borderBottom: i < risk.controls.length - 1 ? '1px solid rgba(74,74,96,0.3)' : 'none',
                }}
              >
                <span
                  style={{
                    fontFamily: 'VT323, monospace',
                    fontSize: 16,
                    color: '#D0D0DC',
                  }}
                >
                  {ctrl.name}
                </span>
                <ControlStatusBadge status={ctrl.status} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Data Sources */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <div className="mb-3">
            <h2
              style={{
                fontFamily: 'Silkscreen, monospace',
                fontSize: 14,
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#D0D0DC',
              }}
            >
              FONTES DE DADOS
            </h2>
            <div
              className="mt-2"
              style={{
                height: 2,
                background: '#0A0A15',
                borderBottom: '1px solid #4A4A60',
              }}
            />
          </div>
          <div
            className="win-panel"
            style={{
              background: '#161625',
              border: '2px solid',
              borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
              borderRadius: 0,
              padding: '4px',
            }}
          >
            {risk.sources.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: 0.6 + i * 0.05 }}
                className="flex items-center justify-between p-3"
                style={{
                  borderBottom: i < risk.sources.length - 1 ? '1px solid rgba(74,74,96,0.3)' : 'none',
                }}
              >
                <span
                  style={{
                    fontFamily: 'VT323, monospace',
                    fontSize: 16,
                    color: '#D0D0DC',
                  }}
                >
                  {src.name}
                </span>
                <span
                  style={{
                    fontFamily: 'VT323, monospace',
                    fontSize: 14,
                    color: '#555570',
                  }}
                >
                  Sync: {formatDate(src.lastSync)} {formatTime(src.lastSync)}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
