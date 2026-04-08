import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import "@fontsource/inter/latin.css";
import "@fontsource/newsreader/latin.css";

export const metadata: Metadata = {
  title: "Evergreen | Real Estate",
  description: "Modern real estate dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
