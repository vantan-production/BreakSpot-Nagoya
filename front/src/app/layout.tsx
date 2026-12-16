import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Huninn } from "next/font/google";
import "./globals.css";
import "../providers/i18n";
import { LanguageMemory } from "../../components/ui/language-memory";
import { Toaster } from "../../components/ui/toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const huninn = Huninn({
  variable: "--font-huninn",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "BreakSpot Nagoya",
  description: "名古屋のカフェとお土産屋を、地図と条件から探せるアプリ",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#a0ac96",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${huninn.variable} antialiased`}
      >
        {/* スマホ向けの画面なので、PC ではスマホの枠の中に表示する（globals.css） */}
        <div className="phone">
          <div className="app-frame">{children}</div>
          <LanguageMemory />
          <Toaster />
          {/* 確認の小窓などを、枠の中に重ねて出すための場所 */}
          <div id="app-overlay" />
        </div>
      </body>
    </html>
  );
}
