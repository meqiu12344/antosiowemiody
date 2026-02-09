import type { Metadata } from "next";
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
  title: "Antosiowe Miody | Naturalne miody z polskich pasiek",
  description:
    "Antosiowe Miody – mały, rodzinny sklep pokazowy z naturalnymi miodami. Poznaj rodzaje miodów, ich smak, pochodzenie i wartości.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-zinc-900`}
      >
        {children}
      </body>
    </html>
  );
}
