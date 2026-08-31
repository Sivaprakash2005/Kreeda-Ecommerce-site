import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store/provider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import CursorGlow from "@/components/animations/CursorGlow";
import ThemeProvider from "@/components/layout/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "KREEDA — Unleash Your Game | Premium Sports & Athletic Gear",
  description:
    "India's premium destination for professional sports equipment, athletic wear, and fitness gear. Shop cricket, football, badminton, running shoes, gym equipment & more.",
  keywords: [
    "sports equipment",
    "athletic gear",
    "KREEDA",
    "cricket bat",
    "running shoes",
    "fitness equipment",
    "sportswear",
    "India sports store",
  ],
  openGraph: {
    title: "KREEDA — Unleash Your Game",
    description:
      "Premium sports equipment and athletic gear for champions.",
    type: "website",
    locale: "en_IN",
    siteName: "KREEDA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} h-full antialiased`}>
      <body className="min-h-full font-sans transition-colors duration-500">
        <StoreProvider>
          <ThemeProvider>
            <div className="app-shell flex min-h-screen flex-col gap-6">
              <CursorGlow />
              <Navbar />
              <main className="site-main min-w-0 flex-1">{children}</main>
              <Footer />
              <CartDrawer />
            </div>
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
