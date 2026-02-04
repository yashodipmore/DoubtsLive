import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Providers } from "@/components/providers";
import { AIChatWidget } from "@/components/ai/ai-chat-widget";
import "./globals.css";

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "DoubtsLive - Your Doubt, Solved in Minutes",
  description: "AI-powered doubt solving platform for students. Get instant help with Math, Physics, Chemistry, Computer Science and more.",
  keywords: ["education", "doubt solving", "AI tutor", "student help", "online learning"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} antialiased min-h-screen bg-background`}
      >
        <Providers>
          {children}
          <AIChatWidget />
        </Providers>
      </body>
    </html>
  );
}
