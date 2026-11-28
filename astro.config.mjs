// The personal blog: a plain Astro site at the host root. Its whole configuration comes from its
// registry entry through the theme's site helper; its content is prepared in web-platform's
// prototype/blog.
import { defineSiteConfig } from "@mrbogomips/theme";

export default defineSiteConfig("blog", {
  valueProposition: {
    en: "Notes on software, technology and work",
    it: "Appunti su software, tecnologia e lavoro",
  },
  navigation: {
    en: [
      { label: "Articles", path: "articles/" },
      { label: "Tags", path: "tags/" },
      { label: "AI", path: "ai/" },
      { label: "Projects", path: "projects/" },
      { label: "About", path: "about/" },
    ],
    it: [
      { label: "Articoli", path: "articles/" },
      { label: "Tag", path: "tags/" },
      { label: "AI", path: "ai/" },
      { label: "Progetti", path: "projects/" },
      { label: "Chi sono", path: "about/" },
    ],
  },
});
