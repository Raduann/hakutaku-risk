"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Database, Plus, Wifi, FileText } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import { connectedSources } from "@/lib/mock-data";
import { timeAgo } from "@/lib/utils";

const SOURCE_TYPES = ["ERP", "BI", "API", "Docs"] as const;
const FREQUENCIES = ["Tempo real", "Horaria", "Diaria", "Semanal"] as const;
const RISK_CATEGORIES = [
  "Financeiro",
  "Macro",
  "Operacional",
  "Regulatorio",
] as const;

const SOURCE_ICONS: Record<string, React.ReactNode> = {
  SAP: <Database className="w-4 h-4" />,
  Bacen: <Wifi className="w-4 h-4" />,
  Reuters: <FileText className="w-4 h-4" />,
};

export default function IngestPage() {
  // Toast state
  const [toast, setToast] = useState<string | null>(null);

  // New source form
  const [sourceType, setSourceType] = useState<string>("ERP");
  const [sourceName, setSourceName] = useState("");
  const [sourceEndpoint, setSourceEndpoint] = useState("");
  const [sourceFrequency, setSourceFrequency] = useState<string>("Diaria");

  // New risk form
  const [riskName, setRiskName] = useState("");
  const [riskCategory, setRiskCategory] = useState<string>("Financeiro");
  const [riskExposure, setRiskExposure] = useState("");
  const [riskProbability, setRiskProbability] = useState(50);

  function showToast(message: string) {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  }

  function handleConnectSource() {
    showToast("Fonte conectada com sucesso");
    setSourceName("");
    setSourceEndpoint("");
    setSourceType("ERP");
    setSourceFrequency("Diaria");
  }

  function handleAddRisk() {
    showToast("Risco adicionado com sucesso");
    setRiskName("");
    setRiskCategory("Financeiro");
    setRiskExposure("");
    setRiskProbability(50);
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
          INGESTAO AGNOSTICA
        </h1>

        {/* Connected sources */}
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
            FONTES CONECTADAS
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
          }}>
            {connectedSources.map((source) => (
              <div
                key={source.name}
                className="win-panel"
                style={{
                  background: '#161625',
                  borderWidth: '2px',
                  borderStyle: 'solid',
                  borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
                  borderRadius: 0,
                  padding: '14px',
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '8px',
                }}>
                  <span style={{ color: '#8888A0' }}>
                    {SOURCE_ICONS[source.name] || (
                      <Database className="w-4 h-4" />
                    )}
                  </span>
                  <span style={{
                    fontFamily: 'VT323, monospace',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#D0D0DC',
                  }}>
                    {source.name}
                  </span>
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginBottom: '4px',
                }}>
                  <span style={{
                    width: '8px',
                    height: '8px',
                    display: 'inline-block',
                    background: source.status === "active" ? '#5A9E6F' : '#C44040',
                    borderRadius: 0,
                  }} />
                  <span style={{
                    fontFamily: 'VT323, monospace',
                    fontSize: '16px',
                    color: '#8888A0',
                  }}>
                    {source.status === "active" ? "Ativo" : "Inativo"}
                  </span>
                </div>
                <p style={{
                  fontFamily: 'VT323, monospace',
                  fontSize: '14px',
                  color: '#555570',
                }}>
                  Ultimo sync: {timeAgo(source.lastSync)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Add new source */}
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
            ADICIONAR NOVA FONTE
          </h2>

          <div
            className="win-panel"
            style={{
              background: '#161625',
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
              borderRadius: 0,
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            {/* Type selector */}
            <div>
              <label style={{
                display: 'block',
                fontFamily: 'Silkscreen, monospace',
                fontSize: '10px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#8888A0',
                marginBottom: '8px',
              }}>
                TIPO
              </label>
              <div style={{ display: 'flex', gap: '6px' }}>
                {SOURCE_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSourceType(type)}
                    className={sourceType === type ? "win-inset" : "win-btn"}
                    style={{
                      fontFamily: 'Silkscreen, monospace',
                      fontSize: '10px',
                      padding: '6px 14px',
                      background: sourceType === type ? '#0D0D1A' : '#1E1E30',
                      color: sourceType === type ? '#C47A3A' : '#8888A0',
                      borderWidth: '2px',
                      borderStyle: 'solid',
                      borderColor: sourceType === type
                        ? '#0A0A15 #4A4A60 #4A4A60 #0A0A15'
                        : '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
                      borderRadius: 0,
                      cursor: 'pointer',
                      textTransform: 'uppercase',
                    }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Name */}
            <div>
              <label style={{
                display: 'block',
                fontFamily: 'Silkscreen, monospace',
                fontSize: '10px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#8888A0',
                marginBottom: '6px',
              }}>
                NOME
              </label>
              <input
                type="text"
                value={sourceName}
                onChange={(e) => setSourceName(e.target.value)}
                placeholder="Nome da fonte..."
                className="hk-input"
                style={{
                  width: '100%',
                  fontFamily: 'VT323, monospace',
                  fontSize: '18px',
                  background: '#0D0D1A',
                  color: '#D0D0DC',
                  borderWidth: '2px',
                  borderStyle: 'solid',
                  borderColor: '#0A0A15 #4A4A60 #4A4A60 #0A0A15',
                  borderRadius: 0,
                  padding: '6px 10px',
                  outline: 'none',
                }}
              />
            </div>

            {/* Endpoint */}
            <div>
              <label style={{
                display: 'block',
                fontFamily: 'Silkscreen, monospace',
                fontSize: '10px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#8888A0',
                marginBottom: '6px',
              }}>
                ENDPOINT
              </label>
              <input
                type="text"
                value={sourceEndpoint}
                onChange={(e) => setSourceEndpoint(e.target.value)}
                placeholder="https://api.example.com/v1/data"
                className="hk-input"
                style={{
                  width: '100%',
                  fontFamily: 'VT323, monospace',
                  fontSize: '18px',
                  background: '#0D0D1A',
                  color: '#D0D0DC',
                  borderWidth: '2px',
                  borderStyle: 'solid',
                  borderColor: '#0A0A15 #4A4A60 #4A4A60 #0A0A15',
                  borderRadius: 0,
                  padding: '6px 10px',
                  outline: 'none',
                }}
              />
            </div>

            {/* Frequency - sunken select */}
            <div>
              <label style={{
                display: 'block',
                fontFamily: 'Silkscreen, monospace',
                fontSize: '10px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#8888A0',
                marginBottom: '6px',
              }}>
                FREQUENCIA
              </label>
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
                  value={sourceFrequency}
                  onChange={(e) => setSourceFrequency(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    color: '#D0D0DC',
                    fontFamily: 'VT323, monospace',
                    fontSize: '18px',
                    padding: '6px 10px',
                    border: 'none',
                    outline: 'none',
                    cursor: 'pointer',
                    borderRadius: 0,
                  }}
                >
                  {FREQUENCIES.map((f) => (
                    <option key={f} value={f} style={{ background: '#161625', color: '#D0D0DC' }}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleConnectSource}
              className="win-btn-primary"
              style={{
                width: '100%',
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
              CONECTAR FONTE
            </button>
          </div>
        </div>

        {/* Create risk manually */}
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
            CRIAR NOVO RISCO MANUALMENTE
          </h2>

          <div
            className="win-panel"
            style={{
              background: '#161625',
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
              borderRadius: 0,
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            {/* Name */}
            <div>
              <label style={{
                display: 'block',
                fontFamily: 'Silkscreen, monospace',
                fontSize: '10px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#8888A0',
                marginBottom: '6px',
              }}>
                NOME
              </label>
              <input
                type="text"
                value={riskName}
                onChange={(e) => setRiskName(e.target.value)}
                placeholder="Nome do risco..."
                className="hk-input"
                style={{
                  width: '100%',
                  fontFamily: 'VT323, monospace',
                  fontSize: '18px',
                  background: '#0D0D1A',
                  color: '#D0D0DC',
                  borderWidth: '2px',
                  borderStyle: 'solid',
                  borderColor: '#0A0A15 #4A4A60 #4A4A60 #0A0A15',
                  borderRadius: 0,
                  padding: '6px 10px',
                  outline: 'none',
                }}
              />
            </div>

            {/* Category - sunken select */}
            <div>
              <label style={{
                display: 'block',
                fontFamily: 'Silkscreen, monospace',
                fontSize: '10px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#8888A0',
                marginBottom: '6px',
              }}>
                CATEGORIA
              </label>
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
                  value={riskCategory}
                  onChange={(e) => setRiskCategory(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    color: '#D0D0DC',
                    fontFamily: 'VT323, monospace',
                    fontSize: '18px',
                    padding: '6px 10px',
                    border: 'none',
                    outline: 'none',
                    cursor: 'pointer',
                    borderRadius: 0,
                  }}
                >
                  {RISK_CATEGORIES.map((c) => (
                    <option key={c} value={c} style={{ background: '#161625', color: '#D0D0DC' }}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Exposure with R$ prefix */}
            <div>
              <label style={{
                display: 'block',
                fontFamily: 'Silkscreen, monospace',
                fontSize: '10px',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#8888A0',
                marginBottom: '6px',
              }}>
                EXPOSICAO
              </label>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                background: '#0D0D1A',
                borderWidth: '2px',
                borderStyle: 'solid',
                borderColor: '#0A0A15 #4A4A60 #4A4A60 #0A0A15',
                borderRadius: 0,
              }}>
                <span style={{
                  fontFamily: 'VT323, monospace',
                  fontSize: '18px',
                  color: '#555570',
                  paddingLeft: '10px',
                  paddingRight: '4px',
                }}>
                  R$
                </span>
                <input
                  type="text"
                  value={riskExposure}
                  onChange={(e) => setRiskExposure(e.target.value)}
                  placeholder="0,00"
                  className="hk-input"
                  style={{
                    flex: 1,
                    fontFamily: 'VT323, monospace',
                    fontSize: '18px',
                    background: 'transparent',
                    color: '#D0D0DC',
                    border: 'none',
                    borderRadius: 0,
                    padding: '6px 10px',
                    outline: 'none',
                  }}
                />
              </div>
            </div>

            {/* Probability slider */}
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '8px',
              }}>
                <label style={{
                  fontFamily: 'Silkscreen, monospace',
                  fontSize: '10px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: '#8888A0',
                }}>
                  PROBABILIDADE
                </label>
                <span style={{
                  fontFamily: 'VT323, monospace',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  color: '#C47A3A',
                }}>
                  {riskProbability}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={riskProbability}
                onChange={(e) =>
                  setRiskProbability(parseInt(e.target.value, 10))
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
                <span>0%</span>
                <span>100%</span>
              </div>
            </div>

            <button
              onClick={handleAddRisk}
              className="win-btn-primary"
              style={{
                width: '100%',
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
              ADICIONAR RISCO
            </button>
          </div>
        </div>
      </div>

      {/* Toast notification - win-panel style */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: 0 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="win-panel"
            style={{
              position: 'fixed',
              bottom: '24px',
              right: '24px',
              zIndex: 50,
              background: '#1E1E30',
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
              borderRadius: 0,
              padding: '12px 20px',
              borderLeft: '4px solid #C47A3A',
              boxShadow: '4px 4px 0px #0A0A15',
            }}
          >
            <p style={{
              fontFamily: 'VT323, monospace',
              fontSize: '18px',
              color: '#D0D0DC',
            }}>
              {toast}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </AppShell>
  );
}
