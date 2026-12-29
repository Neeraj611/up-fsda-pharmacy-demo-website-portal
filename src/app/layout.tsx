import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Arogya Care Pharmacy | Hazratganj, Lucknow • UP FSDA Transparency Portal",
  description:
    "Trusted neighborhood pharmacy in Hazratganj, Lucknow. Batch-verified medicines, cold-chain storage, live stock & transparent pricing under UP FSDA Circular FSDA/OC/2026-27/3208.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E3A3B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-[#FAF9F6] text-[#172121]">
        {children}
      </body>
    </html>
  );
}
