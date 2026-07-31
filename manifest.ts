import type { Metadata, Viewport } from "next";
import "./globals.css";
import { absoluteUrl, allowIndexing, publicSiteUrl } from "./config/site";

export const metadata: Metadata = {
  metadataBase: new URL(publicSiteUrl),
  title: "Croma Pulso | Identidad, web, contenido y audio original",
  description:
    "Estudio creativo digital para emprendimientos y pequeños negocios. Creamos identidad visual, sitios web, catálogos, contenido para redes y audio original personalizado.",
  applicationName: "Croma Pulso",
  authors: [{ name: "Croma Pulso" }],
  creator: "Croma Pulso",
  publisher: "Croma Pulso",
  alternates: { canonical: publicSiteUrl },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: publicSiteUrl,
    siteName: "Croma Pulso",
    title: "Croma Pulso | Marcas que se ven, se escuchan y se recuerdan",
    description:
      "Identidad visual, sitios web, materiales comerciales, contenido para redes y audio original.",
    images: [
      {
        url: absoluteUrl("/og.png"),
        width: 1728,
        height: 912,
        alt: "Croma Pulso — Marcas que se ven, se escuchan y se recuerdan.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Croma Pulso | Estudio creativo digital",
    description:
      "Marcas que se ven, se escuchan y se recuerdan.",
    images: [absoluteUrl("/og.png")],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/assets/brand/social-icon.svg",
  },
  robots: {
    index: allowIndexing,
    follow: allowIndexing,
    googleBot: {
      index: allowIndexing,
      follow: allowIndexing,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#12141A",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/space-grotesk-latin-variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/manrope-latin-variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
