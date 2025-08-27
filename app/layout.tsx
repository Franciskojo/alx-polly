import AuthButton from "@/components/AuthButton";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AuthProvider } from "@/contexts/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alx Polly - Polling App",
  description: "A modern polling application built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          <header className="border-b">
            <div className="container flex h-16 items-center justify-between py-4">
              <div className="flex items-center gap-6">
                <Link href="/" className="text-xl font-bold">Alx Polly</Link>
                <nav className="hidden md:flex gap-6">
                  <Link href="/polls" className="text-sm font-medium hover:underline">Polls</Link>
                  <Link href="/polls/create" className="text-sm font-medium hover:underline">Create Poll</Link>
                </nav>
              </div>
              <div className="flex items-center gap-4">
                <AuthButton />
              </div>
            </div>
          </header>
          <main>{children}</main>
          <footer className="border-t py-6 md:py-0">
            <div className="container flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row">
              <p className="text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} Alx Polly. All rights reserved.
              </p>
              <div className="flex items-center gap-4">
                <Link href="/" className="text-sm text-muted-foreground hover:underline">Home</Link>
                <Link href="/polls" className="text-sm text-muted-foreground hover:underline">Polls</Link>
              </div>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
