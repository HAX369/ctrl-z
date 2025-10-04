import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Chatbot from "@/components/Chatbot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GigFlow — India's AI Freelancing Hub",
  description:
    "GigFlow connects AI-skilled freelancers with clients across India. Fast, transparent, and result-driven.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-gradient-to-b from-emerald-50 to-white`}>
        <Header />
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        <Chatbot />
      </body>
    </html>
  );
}
