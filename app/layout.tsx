import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Datics AI — AI-Powered Software Development Agency",
  description:
    "We build intelligent software solutions powered by AI. From web & mobile apps to custom AI integrations, Datics AI delivers world-class digital products.",
  keywords: [
    "AI development",
    "software agency",
    "web development",
    "mobile apps",
    "machine learning",
    "UI/UX design",
  ],
  openGraph: {
    title: "Datics AI — AI-Powered Software Development Agency",
    description:
      "We build intelligent software solutions powered by AI. From web & mobile apps to custom AI integrations, Datics AI delivers world-class digital products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-[#0F0F1A] text-white antialiased font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}