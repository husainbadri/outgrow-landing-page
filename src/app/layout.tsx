import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OUTGROW — Organic Branding for Growing Companies",
  description:
    "We craft immersive brand ecosystems rooted in organic design principles. Strategy, identity, and digital experiences that grow with your business.",
  keywords: "branding agency, brand identity, digital design, organic branding",
  openGraph: {
    title: "OUTGROW — Organic Branding for Growing Companies",
    description: "Immersive brand ecosystems rooted in organic design principles.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
