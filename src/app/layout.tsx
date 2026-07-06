import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import OrganizationJsonLd from "@/components/seo/organization-jsonld";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Managed IT & Cybersecurity for SMBs`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Crossguard Cyber delivers managed IT support and enterprise-grade cybersecurity for small and mid-sized businesses. 24/7 monitoring, managed EDR, compliance, and a free IT risk assessment.",
  keywords: [
    "managed IT services",
    "managed service provider",
    "MSP",
    "cybersecurity for small business",
    "managed EDR",
    "IT support",
    "IT risk assessment",
    "compliance IT",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Managed IT & Cybersecurity for SMBs`,
    description:
      "24/7 monitoring, managed EDR, compliance alignment, and vCISO-level guidance — IT and cybersecurity built for growing businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Managed IT & Cybersecurity for SMBs`,
    description:
      "24/7 monitoring, managed EDR, compliance alignment, and vCISO-level guidance — IT and cybersecurity built for growing businesses.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <OrganizationJsonLd />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:font-semibold"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
      {process.env.NEXT_PUBLIC_GA_ID && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      )}
    </html>
  );
}
