import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Layout/Navbar";
import Footer from "../components/Layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DAILY Crypto | Agent Directory",
  description: "The official directory for verified DAILY cryptocurrency agents.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-black text-white antialiased flex flex-col selection:bg-indigo-500/30`}>
        <Navbar />
        <main className="flex-1 overflow-x-hidden pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
