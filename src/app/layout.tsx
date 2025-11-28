import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import LayoutWrapper from "@/components/layout/layout-wrapper";

const poppins = Poppins({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "PT. Prapat SINGLE HUMAN - Realtor & Construction",
  description: "Mitra terpercaya untuk solusi properti, konstruksi, dan infrastruktur yang komprehensif di Indonesia. Realtor & Properti, Konstruksi & Sipil, Infrastruktur & Perencanaan Proyek.",
  keywords: ["PT. Prapat SINGLE HUMAN", "Realtor", "Properti", "Konstruksi", "Sipil", "Infrastruktur", "Pengembangan Lahan", "Konsultasi Teknik", "Indonesia"],
  authors: [{ name: "PT. Prapat SINGLE HUMAN" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "PT. Prapat SINGLE HUMAN - Realtor & Construction",
    description: "Mitra terpercaya untuk solusi properti, konstruksi, dan infrastruktur yang komprehensif di Indonesia",
    url: "https://prapatsh.com",
    siteName: "PT. Prapat SINGLE HUMAN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PT. Prapat SINGLE HUMAN - Realtor & Construction",
    description: "Mitra terpercaya untuk solusi properti, konstruksi, dan infrastruktur yang komprehensif di Indonesia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${poppins.variable} antialiased bg-background text-foreground`}
      >
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
        <Toaster />
      </body>
    </html>
  );
}
