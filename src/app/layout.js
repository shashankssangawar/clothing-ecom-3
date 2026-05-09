import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata = {
  title: "NOVA | Modern Clothing E-Commerce",
  description: "High fidelity Next.js e-commerce demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${space.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col`}>
        <div className="bg-primary text-primary-foreground text-center text-xs font-bold py-2 px-4 tracking-wider uppercase">
          Free shipping on all orders over ₹2000 &bull; Use code WELCOME25 for 25% off
        </div>
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <Toaster theme="dark" position="bottom-right" />
      </body>
    </html>
  );
}
