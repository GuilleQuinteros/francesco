import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FRANCESCO | Pizza, Pasta & Street Food",
  description: "Una experiencia gastronómica, tres formas de disfrutarla."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body suppressHydrationWarning className="min-h-dvh bg-bg font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
