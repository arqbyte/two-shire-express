
import type { Metadata } from "next";
import { Geist, Geist_Mono, Besley } from "next/font/google";
import "./globals.css";

import Nav from "@/components/nav";
import Header from "@/components/header";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const besley = Besley({
  variable: "--font-besley",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Railway",
  description: "Explore our heritage railway, locomotives and events.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${besley.variable} h-full antialiased`}
    >
      <body className="min-h-full pb-16 md:pb-0">
        <Header />
        <Nav />

        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
