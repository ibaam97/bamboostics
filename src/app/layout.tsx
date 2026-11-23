import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EnquiryCartProvider } from "@/components/EnquiryCartContext";
import EnquiryDrawer from "@/components/EnquiryDrawer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bamboostic | Sustainable Bamboo Products & Materials",
  description:
    "From thriving bamboo groves to premium raw materials and beautifully finished products. We grow, harvest, and craft bamboo with respect for the earth.",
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
        <EnquiryCartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <EnquiryDrawer />
        </EnquiryCartProvider>
      </body>
    </html>
  );
}
