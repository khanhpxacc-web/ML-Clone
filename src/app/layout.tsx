import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FavoritesProvider } from "@/context/favorites-context";
import { CompareProvider } from "@/context/compare-context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MeeyLand - Nền tảng bất động sản hàng đầu Việt Nam",
  description: "Tìm kiếm, mua bán, cho thuê bất động sản dễ dàng và nhanh chóng. Hàng nghìn tin đăng nhà đất, căn hộ, dự án được cập nhật liên tục.",
  keywords: "bất động sản, nhà đất, mua bán nhà, cho thuê nhà, căn hộ, dự án",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <FavoritesProvider>
          <CompareProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </CompareProvider>
        </FavoritesProvider>
      </body>
    </html>
  );
}
