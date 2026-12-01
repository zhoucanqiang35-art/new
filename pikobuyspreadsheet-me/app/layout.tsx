import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://pikobuyspreadsheet.me"),
  title: "PikoBuy Spreadsheet Guide",
  description: "An independent PikoBuy spreadsheet research guide for product links, QC photos, sizing, source checks and shipping planning.",
  robots: { index: true, follow: true },
  icons: {
    icon: "/pikobuy-icon.png",
    shortcut: "/pikobuy-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
