import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Caribe Sin Cuentos", short_name: "Caribe", lang: "es-CO", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#072325", icons: [{ src: "/marca/logo-csc.png", sizes: "146x146", type: "image/png" }] };
}
