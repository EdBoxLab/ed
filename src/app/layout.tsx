
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import SideMenu from "@/components/SideMenu";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Coder's Companion",
  description: "Your AI-powered coding partner",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.className} antialiased`}>
        <div className="flex h-screen bg-gray-100">
          <SideMenu />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header />
            <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-4">
              {children}
            </main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
