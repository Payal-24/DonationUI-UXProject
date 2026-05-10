import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { AnimatePresence } from "framer-motion";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Impact - Non-Profit Organization",
  description: "A modern, minimalistic website for a seamless donation experience and program discovery. Built for the Next.js UI/UX Hackathon.",
};

import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <Navbar />
          <AnimatePresence mode="wait">
            <main className="flex-1 flex flex-col" key={Math.random()}>
              {children}
            </main>
          </AnimatePresence>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
