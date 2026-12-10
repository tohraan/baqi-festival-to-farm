import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import { StoreProvider } from "@/lib/store";
import { Header } from "@/components/Header";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["SOFT", "opsz"] });
const plex = IBM_Plex_Sans_Arabic({ variable: "--font-plex", subsets: ["arabic", "latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Baqi · باقي · From festival to farm",
  description: "Turn Liwa festival visits into lasting income for Al Dhafra producers and youth. Hackathon prototype with seed data.",
};
export const viewport: Viewport = { themeColor: "#5a3220", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plex.variable} h-full antialiased`}>
      <body className="grain min-h-full">
        <StoreProvider>
          <Suspense><Header /></Suspense>
          <main className="mx-auto w-full max-w-6xl px-4 pb-24 pt-4 sm:px-6"><Suspense>{children}</Suspense></main>
          <footer className="mx-auto max-w-6xl px-6 pb-10 text-xs text-date/60">
            Hackathon prototype · All producers, people and numbers are fictional seed data unless cited · Stall applications remain with the official Liwa festival app.
          </footer>
        </StoreProvider>
      </body>
    </html>
  );
}
