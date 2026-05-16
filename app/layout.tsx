import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SKU Generator for Shopify – Auto-generate variant SKUs",
  description: "Automatically generate consistent, searchable SKU codes for all your Shopify product variants using customizable naming conventions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a600fe96-ebc0-483d-a31b-48c21cfc0f8d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
