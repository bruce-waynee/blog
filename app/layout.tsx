import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Footer } from "./footer";
import { Header } from "./header";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  fallback: ["ui-monospace", "SFMono-Regular", "Consolas", "Liberation Mono", "Menlo", "monospace"],
});

export const metadata: Metadata = {
  title: "Muhamad Ali Mousa",
  description:
    "Application developer (IHK) from Germany who builds reliable, well-structured software with .NET, TypeScript and AI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // next-themes sets the theme class on <html> before React hydrates.
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="m-auto max-w-2xl dark:text-gray-100">
        <ThemeProvider attribute="class">
          <main className="min-h-screen p-6 pt-3 md:pt-6">
            <Header />
            <div className="motion-safe:animate-fade-in">{children}</div>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
