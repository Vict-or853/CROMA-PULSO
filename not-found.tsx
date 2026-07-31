import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Croma Pulso — Estudio creativo digital",
    short_name: "Croma Pulso",
    description: "Marcas que se ven, se escuchan y se recuerdan.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f1e9",
    theme_color: "#12141a",
    lang: "es-MX",
    icons: [
      {
        src: "/assets/brand/social-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
