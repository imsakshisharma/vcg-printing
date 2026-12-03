import type { Metadata } from "next";
import "./globals.css";
import { VcgProvider } from "@/context/VcgContext";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "VCG Printing | Commercial & Architectural Signage",
  description:
    "National and local commercial signage fabrication, 2D sign customizer, categorized project gallery, and queue deposit checkout for VCG Printing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Oswald:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <VcgProvider>
          <SiteShell>{children}</SiteShell>
        </VcgProvider>
      </body>
    </html>
  );
}
