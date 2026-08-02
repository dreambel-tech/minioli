import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

const siteTitle = "Minioli — Forme ton mot";
const siteDescription =
  "Un clavier joyeux et simple pour former des mots et les écouter.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const origin = new URL(`${protocol}://${host}`);
  const imageUrl = new URL("/og.png", origin).toString();

  return {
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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
