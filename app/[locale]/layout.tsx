import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Poppins } from "next/font/google";
import type { Metadata } from "next";
import SmoothScroll from "@/components/layout/SmoothScroll";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins-google",
});

export const metadata: Metadata = {
  title: "Premium Landing Page",
  description: "Next.js migration with GSAP animations",
};

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={`${poppins.className} ${poppins.variable} font-sans`}>
        <NextIntlClientProvider messages={messages}>
          <TopBar />
          <Header />
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
