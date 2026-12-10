import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import { StoreProvider } from "@/lib/store";
import { Header } from "@/components/Header";

const mono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500", "600"] });
const plex = IBM_Plex_Sans_Arabic({ variable: "--font-plex", subsets: ["arabic", "latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Baqi باقي: keep selling after the festival",
  description: "Turn Liwa festival visits into lasting income for Al Dhafra producers and youth. Hackathon prototype with seed data.",
};
export const viewport: Viewport = { themeColor: "#f5f1e8", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${mono.variable} ${plex.variable} h-full antialiased`}>
      <body className="min-h-full">
        <StoreProvider>
          <Suspense><Header /></Suspense>
          <main className="mx-auto w-full max-w-6xl px-4 pb-24 pt-4 sm:px-6"><Suspense>{children}</Suspense></main>
          <footer className="rule mx-auto max-w-6xl px-4 py-8 text-xs leading-relaxed text-ink/55 sm:px-6">
            Baqi is a prototype built for the Tatweer hackathon. The farms, people and figures in it are invented for the demo, except where a source is named. Stall applications for Liwa go through the official festival app, not Baqi.
          </footer>
        </StoreProvider>
      </body>
    </html>
  );
}
