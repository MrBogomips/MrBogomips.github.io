// The personal blog: a plain Astro site at the host root. Its whole configuration comes from its
// registry entry through the theme's site helper; its pages read the content module.
import mdx from "@astrojs/mdx";
import { defineSiteConfig } from "@mrbogomips/theme";

export default defineSiteConfig("blog", {
  // What every page and the search show: the articles, the projects and the way of working.
  content: "src/lib/content.ts",
  // The pages of the docs sites, for the search. A build rewrites the file from each site's llms.txt: commit it.
  documentation: "src/data/documentation.json",
  // An article with a drawn diagram is an .mdx file.
  astro: { integrations: [mdx()] },
  valueProposition: {
    en: "Software and AI notes by Giovanni Costagliola",
    it: "Software e AI, appunti di Giovanni Costagliola",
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
