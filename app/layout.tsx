import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "@/styles/globals.css";

// Heading font: Space Grotesk
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

// Body font: Inter
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LaughTech | 90's Retro-Tech Community",
  description: "Join LaughTech - Where retro meets modern tech. A community for tech enthusiasts embracing the 90's aesthetic with cutting-edge knowledge.",
  keywords: ["tech community", "retro tech", "90s tech", "coding", "developers"],
  authors: [{ name: "LaughTech" }],
  openGraph: {
    title: "LaughTech | 90's Retro-Tech Community",
    description: "Where retro meets modern tech. Join our community today!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} antialiased bg-bg-main text-text-main min-h-screen flex flex-col`}
        suppressHydrationWarning
      >
        {/* Navbar */}
        <Navbar />

        {/* Main Content Wrapper - No constraints for full-width sections */}
        <main className="flex-grow">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
