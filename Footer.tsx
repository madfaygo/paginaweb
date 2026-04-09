import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MADFAYGO — Streetwear & DTF Printing",
  description:
    "La nueva era del streetwear. Mas de 30 drops exclusivos. Disenos unicos, impresion DTF premium, entrega en 48h.",
  keywords: ["streetwear", "DTF printing", "drops", "ropa urbana", "madfaygo"],
  openGraph: {
    title: "MADFAYGO — Streetwear & DTF Printing",
    description: "La nueva era del streetwear. Mas de 30 drops exclusivos.",
    siteName: "MADFAYGO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F8F6] text-[#0D0D0D]">
        {children}
      </body>
    </html>
  );
}
