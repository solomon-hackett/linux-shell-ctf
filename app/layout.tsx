import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

export const mono = JetBrains_Mono();

export const metadata: Metadata = {
  title: {
    template: "%s | Linux Shell",
    default: "Linux Shell",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className={`flex flex-col min-h-full ${mono.className}`}>
        {children}
      </body>
    </html>
  );
}
