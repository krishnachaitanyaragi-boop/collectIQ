import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "CollectIQ — AI-Powered Accounts Receivable & Collections Intelligence",
  description: "Autonomous receivables management, intelligent cash flow forecasting, and AI-driven collection workflows for high-growth finance teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#080B14] text-[#F8FAFC] selection:bg-[#8B5CF6]/30 selection:text-[#22D3EE]`}
      >
        {children}
      </body>
    </html>
  );
}
