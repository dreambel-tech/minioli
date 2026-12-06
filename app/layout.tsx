import type { Metadata } from "next";
import "./globals.css";

const siteTitle = "Minioli — Forme ton mot";
const siteDescription =
  "Un clavier joyeux et simple pour former des mots et les écouter.";

// The site is a static export: its public origin is fixed, not read from the request.
const origin = new URL("https://minioli.dreambel.tech");
const imageUrl = new URL("/og.png", origin).toString();

export const metadata: Metadata = {
  metadataBase: origin,
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: siteTitle,
    description: siteDescription,
    url: origin.toString(),
    images: [
      {
        url: imageUrl,
        width: 1536,
        height: 1024,
        alt: "Minioli — Forme ton mot",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [imageUrl],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        {children}
        {/* Cloudflare Web Analytics, site minioli.dreambel.tech: cookieless visit and page view counts. */}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "fee975469eb940a6b42f899fb7b1ed84"}'
        />
      </body>
    </html>
  );
}
