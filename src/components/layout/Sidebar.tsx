"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquare,
  Bell,
  Globe,
  Sliders,
  Plus,
  User,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/copilot", label: "Copiloto", icon: MessageSquare },
  { href: "/alerts", label: "Alertas", icon: Bell },
  { href: "/macro", label: "Macro", icon: Globe },
  { href: "/simulator", label: "Simulador", icon: Sliders },
];

export default function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const pathname = usePathname();

  const sidebarWidth = isExpanded ? 200 : 52;

  return (
    <aside
      className="h-screen flex flex-col shrink-0 transition-all duration-200 ease-in-out"
      style={{
        width: sidebarWidth,
        background: "#161625",
        borderRight: "2px solid",
        borderColor: "#4A4A60",
        borderRightColor: "#0A0A15",
        fontFamily: "'VT323', monospace",
      }}
    >
      {/* Logo area */}
      <div
        className="flex flex-col items-center justify-center shrink-0"
        style={{
          padding: isExpanded ? "12px 8px 8px" : "12px 4px 8px",
          borderBottom: "2px solid",
          borderBottomColor: "#0A0A15",
        }}
      >
        <img
          src="/HKTK-ARTES-R02_LOGO-H-00-SELO.svg"
          alt="Hakutaku"
          className="hk-logo-pixel"
          style={{
            height: isExpanded ? 40 : 32,
            width: "auto",
            filter: "brightness(0.9) sepia(0.3)",
            imageRendering: "pixelated",
          }}
        />
        {isExpanded && (
          <span
            style={{
              fontFamily: "'Silkscreen', cursive",
              fontSize: "11px",
              color: "#C47A3A",
              letterSpacing: "3px",
              marginTop: "6px",
            }}
          >
            HAKUTAKU
          </span>
        )}
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setIsExpanded((prev) => !prev)}
        className="flex items-center justify-center shrink-0"
        style={{
          height: 28,
          margin: "4px 4px",
          background: "#1E1E30",
          border: "2px solid",
          borderColor: "#4A4A60 #0A0A15 #0A0A15 #4A4A60",
          color: "#8888A0",
          cursor: "pointer",
          borderRadius: 0,
        }}
      >
        {isExpanded ? (
          <PanelLeftClose size={14} />
        ) : (
          <PanelLeftOpen size={14} />
        )}
      </button>

      {/* Nav items */}
      <nav
        className="flex-1 flex flex-col gap-0 overflow-y-auto"
        style={{ padding: "4px" }}
      >
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className="win-btn flex items-center shrink-0"
              style={{
                gap: isExpanded ? "8px" : "0",
                justifyContent: isExpanded ? "flex-start" : "center",
                height: 32,
                padding: isExpanded ? "0 8px" : "0",
                marginBottom: "2px",
                background: isActive ? "#0D0D1A" : "#1E1E30",
                border: "2px solid",
                borderColor: isActive
                  ? "#0A0A15 #4A4A60 #4A4A60 #0A0A15"
                  : "#4A4A60 #0A0A15 #0A0A15 #4A4A60",
                color: isActive ? "#C47A3A" : "#8888A0",
                textDecoration: "none",
                borderRadius: 0,
                fontFamily: "'VT323', monospace",
                fontSize: "16px",
                transition: "background 0.1s",
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = "#252540";
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = "#1E1E30";
              }}
            >
              <Icon size={16} className="shrink-0" />
              {isExpanded && (
                <span className="whitespace-nowrap">{label}</span>
              )}
            </Link>
          );
        })}

        {/* Ingest button */}
        <Link
          href="/ingest"
          className="win-btn-primary flex items-center shrink-0"
          style={{
            gap: isExpanded ? "8px" : "0",
            justifyContent: isExpanded ? "flex-start" : "center",
            height: 32,
            padding: isExpanded ? "0 8px" : "0",
            marginTop: "6px",
            background: pathname.startsWith("/ingest")
              ? "#7A4A20"
              : "#C47A3A",
            border: "2px solid",
            borderColor: pathname.startsWith("/ingest")
              ? "#0A0A15 #C47A3A #C47A3A #0A0A15"
              : "#E0A060 #7A4A20 #7A4A20 #E0A060",
            color: pathname.startsWith("/ingest") ? "#D0D0DC" : "#0D0D1A",
            textDecoration: "none",
            borderRadius: 0,
            fontFamily: "'VT323', monospace",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          <Plus size={16} className="shrink-0" />
          {isExpanded && (
            <span className="whitespace-nowrap">Ingest</span>
          )}
        </Link>
      </nav>

      {/* Bottom user section - win-statusbar */}
      <div
        className="win-statusbar shrink-0"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          height: 36,
          margin: "4px",
          padding: "0 6px",
          background: "#0D0D1A",
          border: "2px solid",
          borderColor: "#0A0A15 #4A4A60 #4A4A60 #0A0A15",
          borderRadius: 0,
        }}
      >
        <div
          className="flex items-center justify-center shrink-0"
          style={{
            width: 22,
            height: 22,
            background: "#1E1E30",
            border: "1px solid #4A4A60",
            borderRadius: 0,
          }}
        >
          <User size={13} style={{ color: "#8888A0" }} />
        </div>
        {isExpanded && (
          <span
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: "15px",
              color: "#8888A0",
              letterSpacing: "2px",
            }}
          >
            OPERADOR
          </span>
        )}
      </div>
    </aside>
  );
}
