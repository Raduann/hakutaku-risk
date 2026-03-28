import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "HAKUTAKU RISK MANAGEMENT",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-hk-bg-primary text-hk-text-primary font-body hk-scanlines">
        {children}
      </body>
    </html>
  );
}
