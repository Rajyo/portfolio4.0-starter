import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Geist } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: "",
  icons: {
    icon: "",
  },
  authors: [{ name: "", url: "" }],
  description: "",
  keywords: "",
  openGraph: {},
  twitter: {},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.className} flex w-full justify-center antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll>
            <main className="relative flex h-full w-full flex-col gap-24 md:max-w-4xl">
              <Header />
              <section className="px-5 pt-36 sm:pt-44 lg:px-8">
                {children}
                <Analytics />
              </section>
              <Footer />
            </main>
            <Toaster richColors />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
