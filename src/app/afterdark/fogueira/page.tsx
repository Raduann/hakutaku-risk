"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AUTO_SEND_MS = 5000;
const RESPONSE_VISIBLE_MS = 9000;
const RATE_LIMIT_MS = 3000;

type Phase = "idle" | "typing" | "sending" | "showing" | "fading";

export default function FogueiraPage() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [text, setText] = useState("");
  const [response, setResponse] = useState("");
  const [timerProgress, setTimerProgress] = useState(0);

  const phaseRef = useRef<Phase>("idle");
  const textRef = useRef("");
  const autoSendTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const timerStart = useRef<number>(0);
  const timerRaf = useRef<number>(0);
  const lastSendTime = useRef(0);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  // Keep refs in sync
  useEffect(() => { phaseRef.current = phase; }, [phase]);
  useEffect(() => { textRef.current = text; }, [text]);

  const resetAutoSend = useCallback(() => {
    if (autoSendTimer.current) clearTimeout(autoSendTimer.current);
    autoSendTimer.current = null;
    cancelAnimationFrame(timerRaf.current);
    setTimerProgress(0);
  }, []);

  const sendMessage = useCallback(async () => {
    if (phaseRef.current === "sending" || phaseRef.current === "showing") return;
    const now = Date.now();
    if (now - lastSendTime.current < RATE_LIMIT_MS) return;
    const msg = textRef.current.trim();
    if (!msg) return;

    lastSendTime.current = now;
    resetAutoSend();
    setPhase("sending");
    setText("");

    // Wait for smoke-out animation
    await sleep(1200);

    // Call API
    let reply = "...";
    try {
      const res = await fetch("/api/fogueira", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg }),
      });
      if (res.ok) {
        const data = await res.json();
        reply = data.reply || "...";
      }
    } catch {
      reply = "...";
    }

    setResponse(reply);
    setPhase("showing");

    await sleep(RESPONSE_VISIBLE_MS);
    setPhase("fading");

    await sleep(1500);
    setResponse("");
    setPhase("idle");
  }, [resetAutoSend]);

  const startAutoSend = useCallback(() => {
    resetAutoSend();
    timerStart.current = Date.now();

    const tick = () => {
      const elapsed = Date.now() - timerStart.current;
      const progress = Math.min(elapsed / AUTO_SEND_MS, 1);
      setTimerProgress(progress);
      if (progress < 1) {
        timerRaf.current = requestAnimationFrame(tick);
      }
    };
    timerRaf.current = requestAnimationFrame(tick);

    autoSendTimer.current = setTimeout(() => {
      if (phaseRef.current === "typing" && textRef.current.length > 0) {
        sendMessage();
      }
    }, AUTO_SEND_MS);
  }, [resetAutoSend, sendMessage]);

  // Global keyboard handler
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (phaseRef.current !== "idle" && phaseRef.current !== "typing") return;

      if (e.key === "Enter") {
        e.preventDefault();
        if (textRef.current.length > 0) sendMessage();
        return;
      }

      if (e.key === "Backspace") {
        e.preventDefault();
        if (textRef.current.length > 0) {
          setText((prev) => {
            const next = prev.slice(0, -1);
            if (next.length > 0) startAutoSend();
            else resetAutoSend();
            return next;
          });
        }
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.length !== 1) return;

      if (phaseRef.current === "idle") setPhase("typing");
      setText((prev) => prev + e.key);
      startAutoSend();
    }

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [sendMessage, startAutoSend, resetAutoSend]);

  // Mobile: tap to focus
  useEffect(() => {
    function handleTouch() {
      if (phaseRef.current === "idle" || phaseRef.current === "typing") {
        mobileInputRef.current?.focus();
      }
    }
    document.addEventListener("touchstart", handleTouch);
    document.addEventListener("click", handleTouch);
    return () => {
      document.removeEventListener("touchstart", handleTouch);
      document.removeEventListener("click", handleTouch);
    };
  }, []);

  // GIF fallback handling
  const [gifLoaded, setGifLoaded] = useState(false);

  return (
    <div style={{
      width: "100vw",
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(180deg, #2d2d44 0%, #1a1a2e 40%, #0d0d1a 100%)",
      backgroundImage: "url(/HKTK-AFTERDARK-GRADIENTE-ESCURO.png)",
      backgroundSize: "cover",
      backgroundPosition: "center",
      overflow: "hidden",
      userSelect: "none",
      cursor: "default",
      fontFamily: "'JetBrains Mono', monospace",
    }}>
      {/* Mascot */}
      <div style={{ position: "relative", width: "clamp(220px, 45vw, 400px)", aspectRatio: "1", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        {/* Try loading the GIF */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/HKTK-AFTERDARK-FOGUEIRA-LOOP.gif"
          alt=""
          onLoad={() => setGifLoaded(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            display: gifLoaded ? "block" : "none",
          }}
        />
        {/* CSS fire fallback */}
        {!gifLoaded && <CSSFire />}
      </div>

      {/* Response area */}
      <div style={{ minHeight: 60, maxWidth: 600, width: "90%", textAlign: "center", padding: "12px 0", flexShrink: 0 }}>
        <AnimatePresence mode="wait">
          {response && phase === "showing" && (
            <motion.div
              key="response"
              initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 0.85, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(2px)" }}
              transition={{ duration: 1, ease: "easeOut" }}
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "clamp(18px, 3vw, 24px)",
                color: "#E8DCC8",
                lineHeight: 1.5,
                letterSpacing: "0.02em",
              }}
            >
              {response}
            </motion.div>
          )}
          {response && phase === "fading" && (
            <motion.div
              key="response-fade"
              initial={{ opacity: 0.85 }}
              animate={{ opacity: 0, filter: "blur(2px)" }}
              transition={{ duration: 1.5, ease: "easeIn" }}
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "clamp(18px, 3vw, 24px)",
                color: "#E8DCC8",
                lineHeight: 1.5,
                letterSpacing: "0.02em",
              }}
            >
              {response}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input area */}
      <div style={{ minHeight: 50, maxWidth: 600, width: "90%", textAlign: "center", position: "relative", padding: "16px 0", flexShrink: 0 }}>
        <AnimatePresence mode="wait">
          {phase === "sending" && text === "" ? null : (
            <span>
              {phase === "sending" ? (
                <motion.span
                  key="smoke"
                  initial={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  animate={{ opacity: 0, y: -30, filter: "blur(8px)" }}
                  transition={{ duration: 1.2, ease: "easeIn" }}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "clamp(16px, 2.5vw, 20px)",
                    fontWeight: 300,
                    color: "#F5A623",
                    textShadow: "0 0 12px rgba(245, 166, 35, 0.4)",
                    display: "inline-block",
                  }}
                >
                  {textRef.current}
                </motion.span>
              ) : (
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "clamp(16px, 2.5vw, 20px)",
                    fontWeight: 300,
                    color: "#F5A623",
                    textShadow: "0 0 12px rgba(245, 166, 35, 0.4)",
                    lineHeight: 1.4,
                    wordBreak: "break-word",
                  }}
                >
                  {text}
                </span>
              )}
            </span>
          )}
        </AnimatePresence>

        {/* Pulsing cursor */}
        {(phase === "idle") && text.length === 0 && (
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3], boxShadow: ["0 0 8px rgba(245,166,35,0.3)", "0 0 20px rgba(245,166,35,0.6)", "0 0 8px rgba(245,166,35,0.3)"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            style={{
              display: "inline-block",
              width: 2,
              height: "1.2em",
              background: "#FF6B35",
              verticalAlign: "text-bottom",
              borderRadius: 1,
            }}
          />
        )}

        {/* Timer bar */}
        {timerProgress > 0 && (phase === "typing") && (
          <div style={{ width: 60, height: 2, margin: "12px auto 0", background: "rgba(245,166,35,0.1)", borderRadius: 1, overflow: "hidden" }}>
            <div style={{
              height: "100%",
              width: `${(1 - timerProgress) * 100}%`,
              background: "linear-gradient(90deg, #F5A623, #E63946)",
              borderRadius: 1,
              transition: "width 0.1s linear",
            }} />
          </div>
        )}
      </div>

      {/* Hidden input for mobile */}
      <input
        ref={mobileInputRef}
        type="text"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        style={{ position: "fixed", top: -100, left: -100, width: 1, height: 1, opacity: 0, fontSize: 16 }}
        onInput={(e) => {
          const val = (e.target as HTMLInputElement).value;
          setText(val);
          textRef.current = val;
          if (val.length > 0) {
            if (phaseRef.current === "idle") setPhase("typing");
            startAutoSend();
          } else {
            resetAutoSend();
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            if (textRef.current.length > 0) sendMessage();
          }
        }}
      />
    </div>
  );
}

/* ─── CSS Fire Fallback ─── */
function CSSFire() {
  return (
    <div style={{ position: "relative" }}>
      <div style={{ position: "relative", width: 80, height: 120 }}>
        <Flame className="main" size={50} height={90} color="radial-gradient(ellipse at bottom, #F5A623 0%, #E63946 60%, transparent 100%)" blur={2} delay={0} />
        <Flame className="inner" size={30} height={60} color="radial-gradient(ellipse at bottom, #FFD93D 0%, #F5A623 70%, transparent 100%)" blur={1} delay={0.1} />
        <Flame className="core" size={14} height={35} color="radial-gradient(ellipse at bottom, #fff8e1 0%, #FFD93D 80%, transparent 100%)" blur={0} delay={0.2} />
        <div style={{
          position: "absolute",
          bottom: -8,
          left: "50%",
          transform: "translateX(-50%)",
          width: 70,
          height: 14,
          background: "#3a1c0a",
          borderRadius: 4,
          boxShadow: "0 2px 8px rgba(0,0,0,0.6)",
        }} />
      </div>
      {/* Glow */}
      <div style={{
        position: "absolute",
        bottom: -30,
        left: "50%",
        transform: "translateX(-50%)",
        width: 200,
        height: 80,
        background: "radial-gradient(ellipse, rgba(245,166,35,0.15) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      {/* Embers */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -180], x: [0, 15], opacity: [0, 0.8, 0.4, 0] }}
          transition={{ duration: 2.5 + i * 0.3, repeat: Infinity, delay: i * 0.4, ease: "linear" }}
          style={{
            position: "absolute",
            bottom: 20,
            left: `${30 + i * 8}%`,
            width: 3,
            height: 3,
            background: "#F5A623",
            borderRadius: "50%",
          }}
        />
      ))}
    </div>
  );
}

function Flame({ size, height, color, blur, delay }: { className: string; size: number; height: number; color: string; blur: number; delay: number }) {
  return (
    <motion.div
      animate={{
        scaleY: [1, 1.05, 0.95, 1.02],
        scaleX: [1, 0.95, 1.02, 0.98],
        rotate: [-1, 1, -0.5, 0.5],
      }}
      transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse", delay, ease: "easeInOut" }}
      style={{
        position: "absolute",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: size,
        height: height,
        background: color,
        borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
        filter: blur ? `blur(${blur}px)` : undefined,
      }}
    />
  );
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
