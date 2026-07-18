import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin", "cyrillic"],
  variable: "--font-plex",
  weight: ["400", "500", "600"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin", "cyrillic"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "РемонтДом — демонстрационный сайт ремонта с AI-сметчиком",
  description:
    "Портфолио-кейс Натальи Смирновой: UX/UI, frontend-разработка и AI-сметчик для вымышленной компании по ремонту.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${plex.variable} ${sourceSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
