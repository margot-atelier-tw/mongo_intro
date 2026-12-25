import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LotteryModal from "@/components/LotteryModal";
import NameModal from "@/components/NameModal";
import { NameProvider } from "@/components/NameProvider";
import WelcomeBanner from "@/components/WelcomeBanner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "芒果本舖｜台南玉井芒果產地直送",
  description: "嚴選台南玉井愛文、金煌等人氣芒果品種，產地直送到你家，一份設計練習用的展示網站。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col overflow-x-hidden bg-paper font-sans text-ink">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-[#e2672b]/10 blur-[120px]" />
          <div className="absolute bottom-[-15%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-[#3f6b4a]/10 blur-[120px]" />
          <div className="grain absolute inset-0 opacity-[0.05]" />
        </div>

        <NameProvider>
          <WelcomeBanner />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <LotteryModal />
          <NameModal />
        </NameProvider>
      </body>
    </html>
  );
}
