import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/contexts/I18nContext";
import { LocationProvider } from "@/contexts/LocationContext";
import { VenueProvider } from "@/contexts/VenueContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Fellowship of the Feast",
  description: "Discover nearby food and drink venues with a Lord of the Rings themed experience",
  keywords: ["food", "restaurants", "bars", "coffee", "venues", "geolocation", "LOTR"],
  authors: [{ name: "Fellowship of the Feast" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&display=swap"
          rel="preload"
          as="style"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.variable} antialiased bg-parchment text-forged-iron`}>
        <I18nProvider>
          <LocationProvider>
            <VenueProvider>
              {children}
            </VenueProvider>
          </LocationProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
