"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AppShell from "@/components/layout/AppShell";
import { risks } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

interface SliderConfig {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  format: (v: number) => string;
}

const SLIDERS: SliderConfig[] = [
  {
    key: "selic",
    label: "SELIC",
    min: 10,
    max: 20,
    step: 0.25,
    defaultValue: 14.25,
    format: (v) => `${v.toFixed(2)}%`,
  },
  {
    key: "atrasoNf",
    label: "Atraso NF (dias)",
    min: 0,
    max: 90,
    step: 1,
    defaultValue: 12,
    format: (v) => `${v} dias`,
  },
  {
    key: "cambio",
    label: "Cambio USD/BRL",
    min: 4.0,
    max: 7.0,
    step: 0.01,
    defaultValue: 5.12,
    format: (v) => `R$${v.toFixed(2)}`,
  },
  {
    key: "receita",
    label: "Variacao Receita (%)",
    min: -50,
    max: 50,
    step: 1,
    defaultValue: 0,
    format: (v) => `${v > 0 ? "+" : ""}${v}%`,
  },
];

function computeSimulated(
  selic: number,
  atrasoNf: number,
  cambio: number,
  receita: number
) {
  return risks.map((risk) => {
    let multiplier = 1;

    if (risk.category === "financial") {
      const selicDelta = Math.max(0, selic - 14.0);
      multiplier += selicDelta * 0.03;
    }

    if (risk.category === "operational") {
      const delayDelta = Math.max(0, atrasoNf - 7);
      multiplier += delayDelta * 0.015;
    }

    if (risk.category === "financial" || risk.category === "macro") {
      const cambioDelta = Math.max(0, (cambio - 5.0) / 0.1);
      multiplier += cambioDelta * 0.02;
    }

    multiplier += receita / 100;

    const simulatedValue = Math.round(risk.exposureValue * multiplier);

    return {
      ...risk,
      simulatedValue,
      delta: simulatedValue - risk.exposureValue,
      deltaPercent:
        ((simulatedValue - risk.exposureValue) / risk.exposureValue) * 100,
    };
  });
}

export default function SimulatorPage() {
  const [values, setValues] = useState<Record<string, number>>({
    selic: 14.25,
    atrasoNf: 12,
    cambio: 5.12,
    receita: 0,
  });
  const [flash, setFlash] = useState(false);

  const updateValue = useCallback((key: string, val: number) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  }, []);

  const simulated = useMemo(
    () =>
      computeSimulated(
        values.selic,
        values.atrasoNf,
        values.cambio,
        values.receita
      ),
    [values]
  );

  const currentTotal = risks.reduce((sum, r) => sum + r.exposureValue, 0);
  const simulatedTotal = simulated.reduce(
    (sum, r) => sum + r.simulatedValue,
    0
  );
  const totalDelta = simulatedTotal - currentTotal;
  const totalDeltaPercent = (totalDelta / currentTotal) * 100;

  const topAffected = [...simulated]
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta))
    .slice(0, 3);

  function handleSimulate() {
    setFlash(true);
    setTimeout(() => setFlash(false), 300);
  }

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
          SIMULADOR DE CENARIOS
        </h1>

        {/* Parameters - win-panel */}
        <div
          className="win-panel"
          style={{
            background: '#161625',
            borderWidth: '2px',
            borderStyle: 'solid',
            borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
            borderRadius: 0,
            padding: '20px',
          }}
        >
          <h2 style={{
            fontFamily: 'Silkscreen, monospace',
            fontSize: '12px',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#8888A0',
            marginBottom: '20px',
          }}>
            PARAMETROS
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px 28px',
          }}>
            {SLIDERS.map((slider) => (
              <div key={slider.key}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '8px',
                }}>
                  <label style={{
                    fontFamily: 'Silkscreen, monospace',
                    fontSize: '12px',
                    color: '#8888A0',
                  }}>
                    {slider.label}
                  </label>
                  <span style={{
                    fontFamily: 'VT323, monospace',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#C47A3A',
                  }}>
                    {slider.format(values[slider.key])}
                  </span>
                </div>
                <input
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={values[slider.key]}
                  onChange={(e) =>
                    updateValue(slider.key, parseFloat(e.target.value))
                  }
                  className="hk-slider"
                  style={{ width: '100%' }}
                />
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: 'VT323, monospace',
                  fontSize: '14px',
                  color: '#555570',
                  marginTop: '4px',
                }}>
                  <span>{slider.format(slider.min)}</span>
                  <span>{slider.format(slider.max)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Simulate button - win-btn-primary */}
          <button
            onClick={handleSimulate}
            className="win-btn-primary"
            style={{
              width: '100%',
              marginTop: '20px',
              fontFamily: 'Silkscreen, monospace',
              fontSize: '12px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              padding: '10px',
              background: '#C47A3A',
              color: '#0D0D1A',
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: '#E8A060 #7A4A20 #7A4A20 #E8A060',
              borderRadius: 0,
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#D48A4A'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#C47A3A'; }}
          >
            SIMULAR CENARIO
          </button>
        </div>

        {/* Results */}
        <motion.div
          animate={flash ? { scale: [1, 1.01, 1] } : {}}
          transition={{ duration: 0.3 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
        >
          <h2 style={{
            fontFamily: 'Silkscreen, monospace',
            fontSize: '12px',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#8888A0',
          }}>
            RESULTADO DA SIMULACAO
          </h2>

          {/* Two panels side by side */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {/* Current exposure */}
            <div
              className="win-panel"
              style={{
                background: '#161625',
                borderWidth: '2px',
                borderStyle: 'solid',
                borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
                borderRadius: 0,
                padding: '20px',
                textAlign: 'center',
              }}
            >
              <p style={{
                fontFamily: 'Silkscreen, monospace',
                fontSize: '10px',
                textTransform: 'uppercase',
                color: '#8888A0',
                letterSpacing: '0.1em',
                marginBottom: '8px',
              }}>
                EXPOSICAO ATUAL
              </p>
              <motion.p
                key={`current-${currentTotal}`}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                style={{
                  fontFamily: 'VT323, monospace',
                  fontSize: '28px',
                  fontWeight: 'bold',
                  color: '#D0D0DC',
                }}
              >
                {formatCurrency(currentTotal)}
              </motion.p>
            </div>

            {/* Simulated exposure */}
            <div
              className="win-panel"
              style={{
                background: '#161625',
                borderWidth: '2px',
                borderStyle: 'solid',
                borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
                borderRadius: 0,
                padding: '20px',
                textAlign: 'center',
              }}
            >
              <p style={{
                fontFamily: 'Silkscreen, monospace',
                fontSize: '10px',
                textTransform: 'uppercase',
                color: '#8888A0',
                letterSpacing: '0.1em',
                marginBottom: '8px',
              }}>
                EXPOSICAO SIMULADA
              </p>
              <motion.p
                key={`sim-${simulatedTotal}`}
                initial={{ opacity: 0.5, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                style={{
                  fontFamily: 'VT323, monospace',
                  fontSize: '28px',
                  fontWeight: 'bold',
                  color: '#D0D0DC',
                }}
              >
                {formatCurrency(simulatedTotal)}
              </motion.p>
              <p style={{
                fontFamily: 'VT323, monospace',
                fontSize: '16px',
                marginTop: '4px',
                color: totalDelta > 0
                  ? '#C44040'
                  : totalDelta < 0
                  ? '#5A9E6F'
                  : '#555570',
              }}>
                {totalDelta > 0 ? "+" : ""}
                {formatCurrency(Math.abs(totalDelta))}{" "}
                ({totalDeltaPercent > 0 ? "+" : ""}
                {totalDeltaPercent.toFixed(1)}%)
              </p>
            </div>
          </div>

          {/* Top 3 most affected */}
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
              RISCOS MAIS AFETADOS
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {topAffected.map((risk, i) => (
                <motion.div
                  key={risk.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  className="hk-card"
                  style={{
                    background: '#161625',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
                    borderRadius: 0,
                    padding: '14px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <p style={{
                      fontFamily: 'VT323, monospace',
                      fontSize: '18px',
                      fontWeight: 'bold',
                      color: '#D0D0DC',
                    }}>
                      {risk.name}
                    </p>
                    <p style={{
                      fontFamily: 'Silkscreen, monospace',
                      fontSize: '10px',
                      color: '#555570',
                      textTransform: 'uppercase',
                    }}>
                      {risk.category}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{
                        fontFamily: 'VT323, monospace',
                        fontSize: '16px',
                        color: '#8888A0',
                      }}>
                        {formatCurrency(risk.exposureValue)}
                      </span>
                      <span style={{
                        fontFamily: 'VT323, monospace',
                        fontSize: '16px',
                        color: '#555570',
                        margin: '0 8px',
                      }}>
                        &rarr;
                      </span>
                      <motion.span
                        key={`affected-${risk.simulatedValue}`}
                        initial={{ opacity: 0.5 }}
                        animate={{ opacity: 1 }}
                        style={{
                          fontFamily: 'VT323, monospace',
                          fontSize: '16px',
                          fontWeight: 'bold',
                          color: '#D0D0DC',
                        }}
                      >
                        {formatCurrency(risk.simulatedValue)}
                      </motion.span>
                    </div>

                    <span style={{
                      fontFamily: 'VT323, monospace',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      minWidth: '60px',
                      textAlign: 'right',
                      color: risk.delta > 0
                        ? '#C44040'
                        : risk.delta < 0
                        ? '#5A9E6F'
                        : '#555570',
                    }}>
                      {risk.deltaPercent > 0 ? "+" : ""}
                      {risk.deltaPercent.toFixed(1)}%
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}
