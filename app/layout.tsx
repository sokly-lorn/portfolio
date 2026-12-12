import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { AmbientSoundProvider } from "@/components/AmbientSoundProvider";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sokly Lorn | Data Analyst · Financial & Quantitative Modelling",
    template: "%s | Sokly Lorn",
  },
  description:
    "Portfolio of Sokly Lorn — Data Analyst specializing in Financial & Quantitative Modelling, IFRS 9 Credit Risk, and MATHS-DISC Erasmus Mundus Joint Master scholar based in Germany.",
  openGraph: {
    title: "Sokly Lorn | Data Analyst · Financial & Quantitative Modelling",
    description:
      "Former PwC Senior Data Analyst (IFRS 9 ECL) and MATHS-DISC Erasmus Mundus scholar specializing in financial and quantitative modelling.",
    type: "website",
  },
};

const themeScript = `
  (() => {
    try {
      const saved = localStorage.getItem("theme");
      const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const theme = saved === "dark" || saved === "light" ? saved : (systemDark ? "dark" : "light");
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(theme);
      document.documentElement.style.colorScheme = theme;
    } catch {
      document.documentElement.classList.add("light");
    }
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-[#FAFAFA] text-[#111827] dark:bg-[#0B0F17] dark:text-[#F3F4F6]">
        <Script
          id="theme-bootstrap"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        <AmbientSoundProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </AmbientSoundProvider>
      </body>
    </html>
  );
}
