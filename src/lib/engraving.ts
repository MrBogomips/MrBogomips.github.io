// The engraving of an article, read from the one place that states it: the `:::engraving` block of its text. The lists
// and the cards take the same picture.
import type { ArticlePicture } from "@mrbogomips/theme/line";

const IMAGES = import.meta.glob<ArticlePicture["image"]>("../content/articles/images/*.{webp,png,jpg}", { eager: true, import: "default" });
const ENGRAVING = /^:::engraving\{yellow="([\d.]+),\s*([\d.]+)"\}\s*\n!\[([^\]]+)\]\(\.\.\/images\/([^\s)]+)/m;

/** The engraving of a Markdown text, or none; `id` names the article in an error. */
export function engravingOf(id: string, markdown: string): ArticlePicture | undefined {
  const found = ENGRAVING.exec(markdown);
  if (!found) return undefined;
  const [, x, y, alt, file] = found;
  const image = IMAGES[`../content/articles/images/${file}`];
  if (!image) throw new Error(`${id}: the engraving ${file} is not in src/content/articles/images/`);
  return { image, alt: alt!, yellow: [Number(x), Number(y)] };
}
