import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const season = localFont({
  src: [
    { path: "../fonts/SeasonMix-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/SeasonMix-Medium.ttf", weight: "500", style: "normal" },
  ],
  variable: "--font-season",
  display: "swap",
});

const avenir = localFont({
  src: [
    { path: "../fonts/AvenirNextCyr-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/AvenirNextCyr-Medium.ttf", weight: "500", style: "normal" },
  ],
  variable: "--font-avenir",
  display: "swap",
});

export const metadata: Metadata = {
  title: "What TIST built in 2026",
  description: "The TIST creator app, ITRA and the tools the TIST team works with.",
  robots: { index: false, follow: false },
  icons: { icon: "/brand/tist-app-icon.png", apple: "/brand/tist-app-icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#0A1B31",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${season.variable} ${avenir.variable}`}>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;d.classList.add('js');if(location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('done');",
          }}
        />
        {children}
      </body>
    </html>
  );
}
