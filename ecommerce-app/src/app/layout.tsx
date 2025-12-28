import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "ShopVerse - Premium E-commerce Store",
  description:
    "Discover quality products at unbeatable prices. Shop electronics, fashion, jewelry, and more at ShopVerse.",
  keywords: [
    "e-commerce",
    "online store",
    "shopping",
    "electronics",
    "fashion",
    "jewelry",
  ],
  authors: [{ name: "ShopVerse" }],
  openGraph: {
    title: "ShopVerse - Premium E-commerce Store",
    description: "Discover quality products at unbeatable prices.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} font-sans antialiased bg-pattern min-h-screen flex flex-col`}
      >
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
