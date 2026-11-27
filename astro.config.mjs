// Fixture blog: a plain Astro site at the host root. Its whole configuration comes from its registry
// entry through the theme's site helper.
import { defineSiteConfig } from "@mrbogomips/theme";

export default defineSiteConfig("blog", {
  valueProposition: {
    en: "Notes on software and the tools I build",
    it: "Appunti su software e strumenti che costruisco",
  },
  styleGuide: true,
  navigation: {
    en: [
      { label: "Articles", path: "" },
      { label: "Projects", path: "projects/" },
      { label: "About", path: "about/" },
    ],
    it: [
      { label: "Articoli", path: "" },
      { label: "Progetti", path: "projects/" },
      { label: "Chi sono", path: "about/" },
    ],
  },
});
