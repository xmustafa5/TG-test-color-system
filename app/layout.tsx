import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "../providers/ThemeProvider";

export const metadata: Metadata = {
  title: "Torch Glare Layout",
  description: "Sidebar layout with torch-glare design system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" data-theme-mode="TORCH">
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.statically.io/gh/TORCH-Corp/SF-PRO-FONT/main/font/fonts.css"
        />
        <link
          rel="preload"
          href="https://cdn.statically.io/gh/TORCH-Corp/SF-PRO-FONT/main/font/SF-Pro.woff2"
          as="font"
          type="font/woff2"
        />
      </head>
      <body>
        <ThemeProvider defaultTheme="dark" defaultThemeMode="TORCH">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
