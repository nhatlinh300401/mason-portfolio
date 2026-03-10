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

export const metadata = {
  title: "Mason Nguyen | Software Engineer",
  description:
    "Backend-focused Software Engineer building scalable systems and AI applications.",
  icon: "./icon.svg",
  openGraph: {
    title: "Mason Nguyen | Software Engineer",
    description:
      "Backend-focused Software Engineer building scalable systems and AI applications.",
    url: "https://mason-portfolio-gilt.vercel.app/",
    siteName: "Mason Nguyen Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
