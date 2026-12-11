// The personal blog: a plain Astro site at the host root. Its whole configuration comes from its
// registry entry through the theme's site helper; its content is prepared in web-platform's
// prototype/blog.
import { defineSiteConfig } from "@mrbogomips/theme";

export default defineSiteConfig("blog", {
  zoomImages: true,
  valueProposition: {
    en: "Notes on software, technology and work",
    it: "Appunti su software, tecnologia e lavoro",
  },
  // GitHub Discussions of this repository, through giscus (values from giscus.app). giscus.json admits
  // only https://mrbogomips.github.io, so local previews show the link to GitHub instead of the widget.
  comments: {
    repo: "MrBogomips/mrbogomips.github.io",
    repoId: "R_kgDOJI3T5Q",
    category: "Announcements",
    categoryId: "DIC_kwDOJI3T5c4DMIRn",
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
