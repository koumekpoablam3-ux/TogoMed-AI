import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider as NextThemesProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TogoMed AI — Diagnostic Intelligent pour Tous",
  description:
    "Plateforme HealthTech d'intelligence artificielle pour le diagnostic médical précoce au Togo. Analyse de symptômes, diagnostic par photo, chatbot médical et orientation vers les centres de santé.",
  keywords: [
    "TogoMed",
    "santé",
    "Togo",
    "diagnostic",
    "IA",
    "intelligence artificielle",
    "médecine",
    "symptômes",
    "HealthTech",
    "Afrique",
  ],
  authors: [{ name: "TogoMed AI Team" }],
  icons: {
    icon: "/logo.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <NextThemesProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </NextThemesProvider>
      </body>
    </html>
  );
}
