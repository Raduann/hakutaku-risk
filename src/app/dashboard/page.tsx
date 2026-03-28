"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { DollarSign, AlertTriangle, Bell, Plus } from "lucide-react";

import AppShell from "@/components/layout/AppShell";
import KpiCard from "@/components/ui/KpiCard";
import RiskCard from "@/components/ui/RiskCard";
import { risks, activityFeed } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  const router = useRouter();

  const totalExposure = risks.reduce((sum, r) => sum + r.exposureValue, 0);
  const activeRisks = risks.length;

  return (
    <AppShell>
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <KpiCard
          label="EXPOSICAO TOTAL"
          value={formatCurrency(totalExposure)}
          icon={<DollarSign size={28} />}
          delay={0}
        />
        <KpiCard
          label="RISCOS ATIVOS"
          value={String(activeRisks)}
          icon={<AlertTriangle size={28} />}
          delay={0.1}
        />
        <KpiCard
          label="ALERTAS ABERTOS"
          value="7"
          icon={<Bell size={28} />}
          delay={0.2}
        />
      </div>

      {/* Risk Map Section */}
      <div className="mb-8">
        <div className="mb-4">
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
            MAPA DE RISCOS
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {risks.map((risk, i) => (
            <RiskCard
              key={risk.id}
              risk={risk}
              index={i}
              onClick={() => router.push(`/dashboard/risk/${risk.id}`)}
            />
          ))}

          {/* New Risk card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: risks.length * 0.05 }}
            onClick={() => router.push("/ingest")}
            className="win-btn flex flex-col items-center justify-center gap-3 min-h-[160px] cursor-pointer transition-colors"
            style={{
              border: '2px dashed #555570',
              background: '#161625',
              borderRadius: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#C47A3A';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#555570';
            }}
          >
            <Plus size={32} style={{ color: '#555570' }} />
            <span
              style={{
                fontFamily: 'Silkscreen, monospace',
                fontSize: 12,
                color: '#555570',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              NOVO RISCO
            </span>
          </motion.div>
        </div>
      </div>

      {/* Activity Feed Section */}
      <div>
        <div className="mb-4">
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
            ATIVIDADE RECENTE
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

        {/* Windows ListView style sunken panel */}
        <div
          className="win-inset"
          style={{
            background: '#0A0A15',
            border: '2px solid',
            borderColor: '#0A0A15 #4A4A60 #4A4A60 #0A0A15',
            padding: '8px 12px',
            maxHeight: 256,
            overflowY: 'auto',
            borderRadius: 0,
          }}
        >
          {activityFeed.map((item, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: i * 0.04 }}
              style={{
                fontFamily: 'VT323, monospace',
                fontSize: 16,
                color: '#8888A0',
                padding: '2px 0',
                borderBottom: '1px solid rgba(74,74,96,0.2)',
              }}
            >
              &gt; {item.time} {item.text}
            </motion.p>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
