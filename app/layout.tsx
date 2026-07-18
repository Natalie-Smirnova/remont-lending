import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const deployedUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (deployedUrl ? `https://${deployedUrl}` : "http://localhost:3000");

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
  metadataBase: new URL(siteUrl),
  title: "РемонтДом — демонстрационный сайт ремонта с AI-сметчиком",
  description:
    "Портфолио-кейс Натальи Смирновой: UX/UI, frontend-разработка и AI-сметчик для вымышленной компании по ремонту.",
  authors: [{ name: "Наталья Смирнова", url: "https://www.nsmirnova.dev/" }],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "РемонтДом",
    title: "Из бетона — в готовый интерьер",
    description: "Демонстрационный сайт ремонта: UX/UI, разработка и AI-сметчик.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Из бетона — в готовый интерьер",
    description: "Демонстрационный сайт ремонта: UX/UI, разработка и AI-сметчик.",
  },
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
