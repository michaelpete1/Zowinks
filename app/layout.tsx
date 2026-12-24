import type { Metadata } from "next";
import Footer from "../components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://zowkins.com",
  ), 
  title: {
    default: "Zowkins Enterprises Ltd",
    template: "%s | Zowkins Enterprises Ltd",
  },
  description:
    "Business laptops, desktops, accessories, and IT procurement solutions for modern teams.",
  verification: {
    google: "8agw80EvOvtr_C3PnzZ0OYiO1jsYU7vjnIue9H_HR2I",
  },
  openGraph: {
    title: "Zowkins Enterprises Ltd",
    description:
      "Business laptops, desktops, accessories, and IT procurement solutions for modern teams.",
    url: "/",
    siteName: "Zowkins Enterprises Ltd",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zowkins Enterprises Ltd",
    description:
      "Business laptops, desktops, accessories, and IT procurement solutions for modern teams.",
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased overflow-x-hidden bg-[linear-gradient(180deg,#050b16_0%,#07142a_45%,#0b1d3b_100%)] text-slate-100">
        {children}
        <Footer />
      </body>
    </html>
  );
}
