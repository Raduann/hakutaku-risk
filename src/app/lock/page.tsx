"use client";

import { useState, FormEvent, KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import TerminalText from "@/components/ui/TerminalText";

export default function LockPage() {
  const router = useRouter();
  const [operator, setOperator] = useState("");
  const [code, setCode] = useState("");
  const [unlocking, setUnlocking] = useState(false);

  function handleSubmit(e?: FormEvent) {
    e?.preventDefault();
    if (unlocking) return;
    setUnlocking(true);
    setTimeout(() => router.push("/dashboard"), 1000);
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (e.key === "Enter") handleSubmit();
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden" style={{ background: '#0D0D1A' }}>
      {/* Grid background */}
      <div className="absolute inset-0 hk-grid-bg" />

      {/* Subtle dither overlay */}
      <div className="absolute inset-0 win-dither" style={{ opacity: 0.03 }} />

      {/* Radar square behind dialog */}
      <div className="absolute flex items-center justify-center" style={{ width: 320, height: 320 }}>
        <div
          className="absolute hk-radar-spin"
          style={{
            width: 280,
            height: 280,
            border: '1px solid rgba(196,122,58,0.15)',
            opacity: 0.5,
          }}
        />
        <div
          className="absolute"
          style={{
            width: 200,
            height: 200,
            border: '1px solid rgba(196,122,58,0.08)',
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex flex-col items-center w-full max-w-md px-6"
      >
        {/* Unlock success overlay */}
        <AnimatePresence>
          {unlocking && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex items-center justify-center"
            >
              <motion.p
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  fontFamily: 'VT323, monospace',
                  fontSize: 24,
                  fontWeight: 'bold',
                  color: '#C47A3A',
                  letterSpacing: '0.15em',
                }}
              >
                SYSTEM UNLOCKED
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Windows-style dialog */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: unlocking ? 0 : 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="win-window w-full"
          style={{
            background: '#161625',
            border: '2px solid #4A4A60',
            borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
          }}
        >
          {/* Title bar */}
          <div
            className="win-titlebar flex items-center justify-between px-2 py-1"
            style={{
              background: 'linear-gradient(90deg, #1A1A35, #2A2A50, #1A1A35)',
              borderBottom: '1px solid #0A0A15',
            }}
          >
            <span
              className="win-titlebar-text"
              style={{
                fontFamily: 'Silkscreen, monospace',
                fontSize: 12,
                color: '#D0D0DC',
                letterSpacing: '0.05em',
              }}
            >
              HAKUTAKU - System Login
            </span>
            <div
              style={{
                width: 18,
                height: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#1E1E30',
                border: '1px solid',
                borderColor: '#4A4A60 #0A0A15 #0A0A15 #4A4A60',
                fontFamily: 'VT323, monospace',
                fontSize: 12,
                color: '#8888A0',
                cursor: 'default',
              }}
            >
              X
            </div>
          </div>

          {/* Window body */}
          <div className="p-6 flex flex-col items-center gap-4">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <img
                src="/HKTK-ARTES-R02_LOGO-H-01.svg"
                className="hk-logo-pixel"
                style={{
                  height: '48px',
                  filter: 'invert(1) sepia(1) saturate(0.5) hue-rotate(-10deg) brightness(0.85)',
                }}
                alt="Hakutaku"
              />
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="text-center"
            >
              <TerminalText
                text="H A K U T A K U"
                speed={40}
                className="text-[22px] font-bold uppercase tracking-[0.15em]"
                style={{ fontFamily: 'Silkscreen, monospace', color: '#C47A3A' }}
              />
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.8 }}
              style={{
                fontFamily: 'VT323, monospace',
                fontSize: 16,
                color: '#8888A0',
                letterSpacing: '0.08em',
              }}
            >
              RISK MANAGEMENT &middot; SYSTEM LOCK
            </motion.p>

            {/* Sunken separator */}
            <div
              className="w-full"
              style={{
                height: 2,
                background: '#0A0A15',
                borderBottom: '1px solid #4A4A60',
              }}
            />

            {/* Form */}
            <motion.form
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 1 }}
              onSubmit={handleSubmit}
              className="w-full space-y-4"
            >
              <div>
                <label
                  className="block mb-1.5"
                  style={{
                    fontFamily: 'VT323, monospace',
                    fontSize: 16,
                    color: '#8888A0',
                    letterSpacing: '0.1em',
                  }}
                >
                  OPERADOR:
                </label>
                <input
                  type="text"
                  value={operator}
                  onChange={(e) => setOperator(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="hk-input w-full"
                  style={{
                    fontFamily: 'VT323, monospace',
                    fontSize: 16,
                    background: '#0A0A15',
                    color: '#D0D0DC',
                    border: '2px solid',
                    borderColor: '#0A0A15 #4A4A60 #4A4A60 #0A0A15',
                    padding: '6px 8px',
                    outline: 'none',
                    borderRadius: 0,
                  }}
                  autoFocus
                />
              </div>

              <div>
                <label
                  className="block mb-1.5"
                  style={{
                    fontFamily: 'VT323, monospace',
                    fontSize: 16,
                    color: '#8888A0',
                    letterSpacing: '0.1em',
                  }}
                >
                  CODIGO:
                </label>
                <input
                  type="password"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="hk-input w-full"
                  style={{
                    fontFamily: 'VT323, monospace',
                    fontSize: 16,
                    background: '#0A0A15',
                    color: '#D0D0DC',
                    border: '2px solid',
                    borderColor: '#0A0A15 #4A4A60 #4A4A60 #0A0A15',
                    padding: '6px 8px',
                    outline: 'none',
                    borderRadius: 0,
                  }}
                />
              </div>

              <button
                type="submit"
                className="win-btn-primary w-full"
                style={{
                  fontFamily: 'Silkscreen, monospace',
                  fontSize: 13,
                  fontWeight: 'bold',
                  letterSpacing: '0.05em',
                  color: '#0D0D1A',
                  background: '#C47A3A',
                  border: '2px solid',
                  borderColor: '#E0A060 #7A4A20 #7A4A20 #E0A060',
                  padding: '8px 16px',
                  cursor: 'pointer',
                  borderRadius: 0,
                  textTransform: 'uppercase',
                }}
              >
                DESBLOQUEAR SISTEMA
              </button>
            </motion.form>
          </div>
        </motion.div>

        {/* Enter hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: unlocking ? 0 : 1 }}
          transition={{ duration: 0.4, delay: 1.4 }}
          className="hk-cursor mt-6"
          style={{
            fontFamily: 'VT323, monospace',
            fontSize: 16,
            color: '#555570',
          }}
        >
          PRESSIONE ENTER PARA DESBLOQUEAR
        </motion.p>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.6 }}
          className="mt-12"
          style={{
            fontFamily: 'VT323, monospace',
            fontSize: 14,
            color: 'rgba(85,85,112,0.5)',
          }}
        >
          &copy; HAKUTAKU DIGITAL
        </motion.p>
      </motion.div>
    </div>
  );
}
