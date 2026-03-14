import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DRENCHMATE – Smart Soaking for a Healthier You",
  description:
    "AI-powered smart appliance and nutrition system for optimal seed and nut soaking. Healthier digestion, better nutrient absorption.",
  openGraph: {
    title: "DRENCHMATE – Smart Soaking for a Healthier You",
    description: "AI-powered smart soaking for seeds, nuts, and spices.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-drench-cream text-[var(--foreground)] antialiased">
        {children}
      </body>
    </html>
  );
}
