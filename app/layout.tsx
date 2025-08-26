import type React from "react";
import type { Metadata } from "next";
import { Work_Sans, Open_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/language-context";

const workSans = Work_Sans({ subsets: ["latin"] });
const openSans = Open_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "indonesia ekspor",
  description: "Penghasil ekspor Indonesia",
  generator: "Yodig Nor R",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${workSans.variable} ${openSans.variable}`}>
      <head>
        <style>{`
html {
  font-family: ${workSans.style.fontFamily}, ${openSans.style.fontFamily};
  --font-sans: ${workSans.variable};
  --font-mono: ${openSans.variable};
}
        `}</style>
      </head>
      <body className="font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
