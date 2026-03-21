import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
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
  title: "DistroAPI - Linux Distributions REST API",
  description:
    "A free, open-source REST API providing comprehensive information about Linux distributions.",
  keywords: ["Linux", "API", "REST", "distributions", "open source"],
  authors: [{ name: "Carlos", url: "https://github.com/CarlosEvCode" }],
  openGraph: {
    title: "DistroAPI - Linux Distributions REST API",
    description:
      "A free, open-source REST API for Linux distributions.",
    type: "website",
    url: "https://distroapi.netlify.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider defaultTheme="system" storageKey="distroapi-theme">
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
