"use client";

import { usePathname } from "next/navigation";

const routeLabels: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/copilot": "Copiloto",
  "/alerts": "Alertas",
  "/macro": "Macro",
  "/simulator": "Simulador",
  "/ingest": "Ingest",
};

function getPageName(pathname: string): string {
  const match = Object.entries(routeLabels).find(([route]) =>
    pathname.startsWith(route)
  );
  return match ? match[1] : "Dashboard";
}

export default function Header() {
  const pathname = usePathname();
  const pageName = getPageName(pathname);

  return (
    <header
      className="flex items-center justify-between shrink-0"
      style={{
        height: 32,
        padding: "0 12px",
        background: "#161625",
        borderBottom: "2px solid",
        borderBottomColor: "#0A0A15",
        borderTop: "none",
        fontFamily: "'VT323', monospace",
      }}
    >
      {/* Left: breadcrumb with Windows path feel */}
      <div className="flex items-center" style={{ gap: "0" }}>
        <span style={{ color: "#555570", fontSize: "15px" }}>
          C:\HAKUTAKU\
        </span>
        <span style={{ color: "#8888A0", fontSize: "15px" }}>
          {" > "}
        </span>
        <span style={{ color: "#D0D0DC", fontSize: "15px" }}>
          {pageName.toUpperCase()}
        </span>
      </div>

      {/* Right: sync timestamp */}
      <div className="flex items-center" style={{ gap: "8px" }}>
        <span
          style={{
            display: "inline-block",
            width: 6,
            height: 6,
            background: "#4A7A4A",
            border: "1px solid #2A4A2A",
            borderRadius: 0,
          }}
        />
        <span style={{ color: "#555570", fontSize: "14px" }}>
          LAST SYNC: 2026-03-27 22:14:03
        </span>
      </div>
    </header>
  );
}
