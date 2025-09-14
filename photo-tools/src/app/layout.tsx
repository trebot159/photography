import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from 'next/link';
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
  title: "Photo Tools",
  description: "A collection of fast, accessible, and shareable photo tools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <header className="py-4 px-8 border-b flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            Photo Tools
          </Link>
          <nav className="flex gap-4">
            <Link href="/nd-calculator" className="text-gray-400 hover:text-white">
              ND Calculator
            </Link>
            <Link href="/dof-fov-visualizer" className="text-gray-400 hover:text-white">
              DOF/FOV Visualizer
            </Link>
          </nav>
        </header>
        <main className="container mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
