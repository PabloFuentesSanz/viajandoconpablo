// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://viajandoconpablo.vercel.app",
  integrations: [react(), sitemap()],
  adapter: vercel({
    webAnalytics: { enabled: true },
    imageService: true,
  }),
  image: {
    domains: ["cdn.sanity.io"],
  },
  vite: {
    ssr: {
      noExternal: ["framer-motion"],
    },
  },
});
