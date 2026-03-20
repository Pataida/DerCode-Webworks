import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import NavbarMobile from "@/components/NavbarMobile";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pataida Deron Chida | DerCode Webworks",
  description:
    "Designing visually stimulating websites and business systems that meet and go beyond end-user expectations.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-black text-white`}>
        {/* Desktop Navbar: Visible on medium screens and up */}
        <div className="hidden md:block">
          <Navbar />
        </div>

        {/* Mobile Navbar: Visible on small screens only */}
        <div className="block md:hidden">
          <NavbarMobile />
        </div>

        <main>{children}</main>
      </body>
    </html>
  );
}
