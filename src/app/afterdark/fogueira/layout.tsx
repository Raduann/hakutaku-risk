import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hakutaku — Fogueira",
};

export default function FogueiraLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=JetBrains+Mono:wght@300;400&display=swap"
        rel="stylesheet"
      />
      <div style={{ margin: 0, padding: 0, overflow: "hidden", background: "#0d0d1a", position: "fixed", inset: 0 }}>
        {children}
      </div>
    </>
  );
}
