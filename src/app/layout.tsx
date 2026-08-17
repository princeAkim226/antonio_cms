import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Antonio CMS",
  description: "Dashboard de gestion du site Antonio Sport Agency",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-dvh bg-ink text-ivory antialiased">{children}</body>
    </html>
  );
}
