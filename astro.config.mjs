// @ts-check
import { defineConfig } from "astro/config";

import tailwind from "@astrojs/tailwind";

import icon from "astro-icon";

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  site: "https://lugp.dev",
  server: { port: 3000 },
  integrations: [tailwind(), icon(), react()],
  image: {
    domains: ["res.cloudinary.com"],
  },
  vite: {
    ssr: {
      noExternal: [
        "@fontsource-variable/space-grotesk",
        "@fontsource/audiowide",
        "@fontsource/poppins",
      ],
    },
  },
});
