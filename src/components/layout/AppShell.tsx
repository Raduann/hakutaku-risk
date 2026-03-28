"use client";

import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{
        background: "#0D0D1A",
        fontFamily: "'VT323', monospace",
      }}
    >
      <Sidebar />

      <div className="flex flex-col flex-1 min-w-0">
        <Header />

        {/* Main content area - win-inset sunken style */}
        <main
          className="flex-1 overflow-y-auto hk-grid-bg"
          style={{
            margin: "4px",
            padding: 16,
            background: "#0D0D1A",
            border: "2px solid",
            borderColor: "#0A0A15 #4A4A60 #4A4A60 #0A0A15",
            borderRadius: 0,
          }}
        >
          {children}
        </main>

        {/* Bottom status bar - Windows taskbar style */}
        <div
          className="shrink-0 flex items-center"
          style={{
            height: 24,
            padding: "0 4px",
            background: "#161625",
            borderTop: "2px solid #4A4A60",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              height: 18,
              padding: "0 8px",
              background: "#0D0D1A",
              border: "1px solid",
              borderColor: "#0A0A15 #4A4A60 #4A4A60 #0A0A15",
              borderRadius: 0,
              fontFamily: "'VT323', monospace",
              fontSize: "13px",
              color: "#555570",
            }}
          >
            HAKUTAKU RISK MANAGEMENT v1.0 | READY
          </div>
        </div>
      </div>
    </div>
  );
}
