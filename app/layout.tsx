import type { Metadata } from "next";
import Navbar from "@/components/NavBar";
import "./globals.css";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Caesar Ning",
  description: "Caesar Ning's Personal Website",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-[#fdf9f1] dark:bg-gray-900 text-gray-900 flex flex-col min-h-screen">

        {/* Navbar wrapper with spacing */}
        <div className="w-full flex justify-center mt-6">
          <Navbar />
        </div>

        {/* Main container (same style as Navbar) */}
        <main className="flex-grow w-full max-w-6xl mx-auto px-6 py-8 bg-white dark:bg-gray-800 shadow-md rounded-xl mt-6">
          {children}
        </main>

        <div className="w-full flex justify-center mt-6">
          <Footer />
        </div>
      </body>
    </html>
  );
}
