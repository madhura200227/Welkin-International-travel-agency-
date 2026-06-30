import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Welkin International Travels | Premium Travel Consultancy in Pune",
  description:
    "Welkin International Travels is Pune's trusted travel consultancy offering international holidays, visa assistance, passport services, corporate travel, honeymoon packages, and customized itineraries. Book your free consultation today.",
  keywords: [
    "travel agency Pune",
    "international travel consultant",
    "visa assistance Pune",
    "passport services",
    "corporate travel management",
    "holiday packages India",
    "honeymoon packages",
    "Welkin International Travels",
  ],
  openGraph: {
    title: "Welkin International Travels | Premium Travel Consultancy in Pune",
    description:
      "Your trusted partner for global travel experiences. International holidays, visa assistance, customized itineraries and more.",
    type: "website",
    locale: "en_IN",
    siteName: "Welkin International Travels",
  },
  twitter: {
    card: "summary_large_image",
    title: "Welkin International Travels | Premium Travel Consultancy in Pune",
    description:
      "Your trusted partner for global travel experiences. International holidays, visa assistance, customized itineraries and more.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
