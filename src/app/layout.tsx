import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Beaker } from "lucide-react";

import Header from "@/components/Header";
import { FavoritesProvider } from "@/context/FavoritesContext";
import { LearningProvider } from "@/context/LearningContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "小学科学模拟实验教学平台",
  description: "面向三至六年级的科学模拟实验平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <FavoritesProvider>
          <LearningProvider>
            {/* 导航栏 */}
            <Header />

            {/* 主要内容区域 */}
            <main className="flex-grow bg-slate-50">
              {children}
            </main>

            {/* 页脚 */}
            <footer className="bg-slate-800 text-white py-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <p className="text-slate-400">© 2026 小学科学模拟实验教学平台 - 开启科学探索之旅</p>
              </div>
            </footer>
          </LearningProvider>
        </FavoritesProvider>
      </body>
    </html>
  );
}
