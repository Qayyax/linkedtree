import type { Metadata, Viewport } from "next";
import "./globals.css";
import { bricolage, caveat, comic } from "./fonts";

export const metadata: Metadata = {
  title: "Tife Olatunji | TifeLogs",
  description:
    "Daily gym logs, my free training plan, gym posters, runs and projects.",
};

export const viewport: Viewport = { themeColor: "#691a96" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${caveat.variable} ${comic.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
