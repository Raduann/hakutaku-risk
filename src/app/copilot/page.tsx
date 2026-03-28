"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import AppShell from "@/components/layout/AppShell";
import TerminalText from "@/components/ui/TerminalText";
import { copilotMockResponses } from "@/lib/mock-data";

interface Message {
  role: "system" | "operator";
  content: string;
}

function renderMarkdown(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} style={{ color: '#C47A3A' }}>{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

const SUGGESTIONS = [
  "Resumo da semana",
  "Top 3 riscos",
  "O que mudou hoje?",
  "Risco de caixa",
];

function findResponse(input: string): string {
  const lower = input.toLowerCase().trim();
  for (const key of Object.keys(copilotMockResponses)) {
    if (lower.includes(key) || key.includes(lower)) {
      return copilotMockResponses[key];
    }
  }
  return "Processando consulta... [funcionalidade em desenvolvimento]";
}

export default function CopilotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "system",
      content:
        "Bem-vindo ao copiloto de risco Hakutaku. Pergunte sobre seus riscos.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  function sendMessage(text: string) {
    if (!text.trim() || isTyping) return;

    const operatorMsg: Message = { role: "operator", content: text.trim() };
    setMessages((prev) => [...prev, operatorMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = findResponse(text);
      const systemMsg: Message = { role: "system", content: response };
      setMessages((prev) => [...prev, systemMsg]);
      setIsTyping(false);
    }, 500);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      sendMessage(input);
    }
  }

  return (
    <AppShell>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', maxHeight: 'calc(100vh - 5rem)' }}>
        {/* Title */}
        <h1 style={{
          fontFamily: 'Silkscreen, monospace',
          fontSize: '14px',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          color: '#D0D0DC',
          marginBottom: '12px',
          borderBottom: '2px solid #4A4A60',
          paddingBottom: '8px',
        }}>
          COPILOTO DE RISCO
        </h1>

        {/* Chat area - sunken win-inset */}
        <div
          className="win-inset"
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '12px',
            marginBottom: '12px',
            background: '#0D0D1A',
            borderWidth: '2px',
            borderStyle: 'solid',
            borderColor: '#0A0A15 #4A4A60 #4A4A60 #0A0A15',
            borderRadius: 0,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {messages.map((msg, i) => {
              const isLast = i === messages.length - 1;
              const isSystemLast = isLast && msg.role === "system";

              return (
                <div key={i} style={{
                  fontFamily: 'VT323, monospace',
                  fontSize: '18px',
                  lineHeight: '1.6',
                }}>
                  {msg.role === "system" ? (
                    <div>
                      <span style={{ color: '#C47A3A', fontWeight: 'bold' }}>
                        SISTEMA &gt;{" "}
                      </span>
                      {isSystemLast ? (
                        <TerminalText
                          text={msg.content}
                          speed={15}
                          className="text-hk-text-primary whitespace-pre-wrap"
                        />
                      ) : (
                        <span style={{ color: '#D0D0DC', whiteSpace: 'pre-wrap' }}>
                          {renderMarkdown(msg.content)}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div>
                      <span style={{ color: '#D0D0DC', fontWeight: 'bold' }}>
                        OPERADOR &gt;{" "}
                      </span>
                      <span style={{ color: '#D0D0DC' }}>{msg.content}</span>
                    </div>
                  )}
                </div>
              );
            })}

            {isTyping && (
              <div style={{
                fontFamily: 'VT323, monospace',
                fontSize: '18px',
              }}>
                <span style={{ color: '#C47A3A', fontWeight: 'bold' }}>
                  SISTEMA &gt;{" "}
                </span>
                <span className="hk-cursor" style={{ animation: 'blink 1s step-end infinite', color: '#C47A3A' }}>&#9608;</span>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Suggestion chips - win-btn style */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => sendMessage(s)}
              className="win-btn"
              style={{
                fontFamily: 'Silkscreen, monospace',
                fontSize: '10px',
                padding: '4px 10px',
                background: '#1E1E30',
                color: '#8888A0',
                borderWidth: '2px',
                borderStyle: 'solid',
                borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
                borderRadius: 0,
                cursor: 'pointer',
                textTransform: 'uppercase',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#C47A3A';
                e.currentTarget.style.borderColor = '#C47A3A #0A0A15 #0A0A15 #C47A3A';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#8888A0';
                e.currentTarget.style.borderColor = '#4A4A60 #0A0A15 #0A0A15 #4A4A60';
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input area */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: '#161625',
          borderWidth: '2px',
          borderStyle: 'solid',
          borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
          padding: '4px 8px',
          borderRadius: 0,
        }}>
          <span style={{
            fontFamily: 'VT323, monospace',
            fontSize: '20px',
            color: '#C47A3A',
            fontWeight: 'bold',
          }}>
            &gt;
          </span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Pergunte sobre seus riscos..."
            className="hk-input"
            disabled={isTyping}
            style={{
              flex: 1,
              fontFamily: 'VT323, monospace',
              fontSize: '18px',
              background: '#0D0D1A',
              color: '#D0D0DC',
              border: '2px solid',
              borderColor: '#0A0A15 #4A4A60 #4A4A60 #0A0A15',
              borderRadius: 0,
              padding: '6px 10px',
              outline: 'none',
            }}
          />
        </div>
      </div>
    </AppShell>
  );
}
