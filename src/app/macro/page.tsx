"use client";

import { motion } from "framer-motion";
import AppShell from "@/components/layout/AppShell";
import MacroCard from "@/components/ui/MacroCard";
import { macroIndicators, macroNews } from "@/lib/mock-data";
import { timeAgo, formatCurrency } from "@/lib/utils";

const IMPACT_CONFIG = {
  high: { label: "ALTO IMPACTO", dot: "\u25A0", color: "#C44040" },
  medium: { label: "MEDIO IMPACTO", dot: "\u25A1", color: "#C4A832" },
  low: { label: "BAIXO IMPACTO", dot: "\u25A1", color: "#5A9E6F" },
} as const;

export default function MacroPage() {
  return (
    <AppShell>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Title */}
        <h1 style={{
          fontFamily: 'Silkscreen, monospace',
          fontSize: '14px',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          color: '#D0D0DC',
          borderBottom: '2px solid #4A4A60',
          paddingBottom: '8px',
        }}>
          MONITOR MACROECONOMICO
        </h1>

        {/* Indicators row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '12px',
        }}>
          {macroIndicators.map((indicator) => (
            <motion.div
              key={indicator.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <MacroCard indicator={indicator} />
            </motion.div>
          ))}
        </div>

        {/* Intelligence feed */}
        <div>
          <h2 style={{
            fontFamily: 'Silkscreen, monospace',
            fontSize: '12px',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#8888A0',
            marginBottom: '12px',
          }}>
            FEED DE INTELIGENCIA
          </h2>

          {/* Feed panel - raised win-panel */}
          <div
            className="win-panel"
            style={{
              background: '#161625',
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
              borderRadius: 0,
            }}
          >
            {macroNews.map((news, i) => {
              const impact = IMPACT_CONFIG[news.impact];

              return (
                <motion.div
                  key={news.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  style={{
                    padding: '14px 16px',
                    borderBottom: i < macroNews.length - 1 ? '1px solid #2A2A40' : 'none',
                  }}
                >
                  {/* Impact badge */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    marginBottom: '6px',
                  }}>
                    <span style={{
                      fontFamily: 'Silkscreen, monospace',
                      fontSize: '10px',
                      color: impact.color,
                    }}>
                      {impact.dot}
                    </span>
                    <span style={{
                      fontFamily: 'Silkscreen, monospace',
                      fontSize: '10px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: impact.color,
                    }}>
                      {impact.label}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 style={{
                    fontFamily: 'VT323, monospace',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#D0D0DC',
                    marginBottom: '4px',
                  }}>
                    {news.title}
                  </h3>

                  {/* Description */}
                  <p style={{
                    fontFamily: 'VT323, monospace',
                    fontSize: '16px',
                    color: '#8888A0',
                    lineHeight: '1.5',
                    marginBottom: '10px',
                  }}>
                    {news.description}
                  </p>

                  {/* Footer metadata */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    fontFamily: 'VT323, monospace',
                    fontSize: '14px',
                    color: '#555570',
                  }}>
                    <span>
                      Contratos afetados: {news.contractsAffected}
                    </span>
                    {news.estimatedImpact && (
                      <span>
                        Impacto estimado:{" "}
                        {formatCurrency(news.estimatedImpact)}
                      </span>
                    )}
                    <span>Fonte: {news.source}</span>
                    <span>{timeAgo(news.timestamp)}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
