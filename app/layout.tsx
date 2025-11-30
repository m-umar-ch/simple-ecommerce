import type { Metadata } from "next";
import { Toaster as Sonner } from "sonner";
import { CartProvider } from "@/hooks/use-cart";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://valortech.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ValorTech - Premium Electronic Accessories & Tech Products",
    template: "%s | ValorTech",
  },
  description:
    "Shop premium electronic accessories at ValorTech. Discover wireless headphones, fast chargers, power banks, screen protectors, and more. Free shipping on orders over $50.",
  keywords: [
    "electronics",
    "electronic accessories",
    "wireless headphones",
    "fast charger",
    "power bank",
    "screen protector",
    "tech accessories",
    "ValorTech",
    "online electronics store",
  ],
  authors: [{ name: "ValorTech" }],
  creator: "ValorTech",
  publisher: "ValorTech",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "ValorTech",
    title: "ValorTech - Premium Electronic Accessories & Tech Products",
    description:
      "Shop premium electronic accessories at ValorTech. Discover wireless headphones, fast chargers, power banks, screen protectors, and more.",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "ValorTech - Premium Electronic Accessories",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ValorTech - Premium Electronic Accessories",
    description:
      "Shop premium electronic accessories. Free shipping on orders over $50.",
    images: [`${siteUrl}/og-image.jpg`],
    creator: "@valortech",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <CartProvider>{children}</CartProvider>

        <Sonner position="bottom-center" closeButton richColors theme="dark" />
      </body>
    </html>
  );
}
