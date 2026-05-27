import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Memoria Eterna | Funeraria digital",
  description:
    "Landing page premium para Memoria Eterna, una startup de tecnologia funeraria con pagos, ceremonias virtuales y acompanamiento humano."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
