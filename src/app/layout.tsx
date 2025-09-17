import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LLM Query App",
  description: "Ask questions to an LLM and get concise answers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <header className="border-b border-black/5 dark:border-white/10 bg-white/70 dark:bg-black/40 backdrop-blur supports-[backdrop-filter]:bg-white/60 supports-[backdrop-filter]:dark:bg-black/30">
          <div className="mx-auto w-full max-w-5xl px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600" />
              <span className="text-sm font-semibold tracking-wide">LLM Query App</span>
            </div>
            <nav className="text-xs text-foreground/70">
              <Link className="hover:text-foreground transition" href="/">Home</Link>
            </nav>
          </div>
        </header>
        <div className="flex-1">
          {children}
        </div>
        <footer className="mt-12 border-t border-black/5 dark:border-white/10">
          <div className="mx-auto w-full max-w-5xl px-6 py-6 text-xs text-foreground/60 flex items-center justify-between">
            <span>© {new Date().getFullYear()} LLM Query App</span>
            <span className="hidden sm:inline">Built with Next.js</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
