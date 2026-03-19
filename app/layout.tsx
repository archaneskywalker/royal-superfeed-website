import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Royal Superfeed - Quality Feed for Quality Life",
  description: "Perusahaan agribisnis terkemuka yang bergerak di bidang produksi pakan ternak dan peternakan ayam petelur. Menyediakan solusi pakan terbaik untuk industri peternakan Indonesia.",
  keywords: "pakan ternak, ayam petelur, egg farm, poultry feed, agriculture, peternakan, Royal Superfeed",
  authors: [{ name: "Royal Superfeed" }],
  openGraph: {
    title: "Royal Superfeed - Quality Feed for Quality Life",
    description: "Perusahaan agribisnis terkemuka yang bergerak di bidang produksi pakan ternak dan peternakan ayam petelur.",
    type: "website",
    locale: "id_ID",
    siteName: "Royal Superfeed",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
