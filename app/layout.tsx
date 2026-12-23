import type { Metadata } from "next";
import { Kumbh_Sans, Nunito } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const kumbh = Kumbh_Sans({
  variable: "--font-kumbh",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${site.name} | ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  icons: { icon: "/images/favicon.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} ${kumbh.variable}`}>
      <body id="top">
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('has-reveal')" }}
        />
        {children}
      </body>
    </html>
  );
}
