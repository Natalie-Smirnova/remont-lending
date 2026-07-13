import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "РемонтДом — ремонт квартир под ключ в срок и по смете",
  description:
    "Демонстрационный проект: лендинг компании по ремонту квартир под ключ с AI-ассистентом. Компания и данные вымышлены.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <div className="bg-ink text-sand-100 text-center text-xs sm:text-sm py-2 px-4">
          Демонстрационный проект. Компания и данные вымышлены.
        </div>
        {children}
      </body>
    </html>
  );
}
