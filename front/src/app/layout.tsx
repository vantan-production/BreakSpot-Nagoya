import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Huninn } from "next/font/google";
import "./globals.css";
import "../providers/i18n";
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
        {/* スマホ向けの画面なので、PC でもスマホ幅で中央に表示する */}
        <div className="app-frame">{children}</div>
        <Toaster />
      </body>
    </html>
  );
}
