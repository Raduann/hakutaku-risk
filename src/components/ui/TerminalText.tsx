"use client";

import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";

interface TerminalTextProps {
  text: string;
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
  onComplete?: () => void;
  keepCursor?: boolean;
}

export default function TerminalText({
  text,
  speed = 20,
  className,
  style: styleProp,
  onComplete,
  keepCursor = false,
}: TerminalTextProps) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  const handleComplete = useCallback(() => {
    setDone(true);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;

    const interval = setInterval(() => {
      i++;
      if (i <= text.length) {
        setDisplayed(text.slice(0, i));
      } else {
        clearInterval(interval);
        handleComplete();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, handleComplete]);

  const showCursor = !done || keepCursor;

  const renderWithBold = (str: string) => {
    const parts = str.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="text-hk-orange-400">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <span
      className={cn(className)}
      style={{ fontFamily: '"VT323", monospace', fontSize: 20, ...styleProp }}
    >
      {renderWithBold(displayed)}
      {showCursor && (
        <span
          className="inline-block ml-[1px]"
          style={{
            animation: "blink-step 1s step-end infinite",
          }}
        >
          {"\u2588"}
        </span>
      )}
      <style jsx>{`
        @keyframes blink-step {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </span>
  );
}
