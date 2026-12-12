import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TouchHover from "@/components/TouchHover";
import { company } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: company.name, template: `%s | ${company.name}` },
  description: company.tagline,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <TouchHover />
      </body>
    </html>
  );
}
