// The drawing at the top of an article, by slug: its argument, told with the line. An article without one opens on a line
// that wanders.
import type { ArticleOpening } from "@mrbogomips/theme/line";
import { cartelDrawing, harnessDrawing, skillDrawing } from "@mrbogomips/theme/line/samples";
import type { Lang } from "./languages";

interface Opening {
  readonly drawing: Pick<ArticleOpening, "wide" | "narrow">;
  readonly words: Readonly<Record<Lang, Required<Pick<ArticleOpening, "label" | "caption">>>>;
}

const HEIGHT = 330;
const WIDE = { width: 1440, weight: 11 } as const;
const NARROW = { width: 600, weight: 9 } as const;

const OPENINGS: Readonly<Record<string, Opening>> = {
  "the-skill-you-dont-write": {
    drawing: { wide: skillDrawing(WIDE.width, HEIGHT, WIDE.weight, 0.76), narrow: skillDrawing(NARROW.width, HEIGHT, NARROW.weight, 0.78) },
    words: {
      en: {
        label: "A straight solid line runs on, left to right. Above it, drawn only in dots, an elaborate looping route with six stops leaves the line and comes back to it: the skill that was never built.",
        caption: "The route in dots was never built. The line gets there anyway.",
      },
      it: {
        label: "Una linea continua va dritta da sinistra a destra. Sopra, disegnato solo a puntini, un percorso elaborato con sei fermate lascia la linea e poi ci ritorna: lo skill mai costruito.",
        caption: "Il percorso a puntini non è mai stato costruito. La linea arriva lo stesso.",
      },
    },
  },
  "harness-engineering-managing-the-genie": {
    drawing: { wide: harnessDrawing(WIDE.width, HEIGHT, WIDE.weight), narrow: harnessDrawing(NARROW.width, HEIGHT, NARROW.weight) },
    words: {
      en: {
        label: "A line thrashes up and down, then enters two rails and runs straight to the right edge.",
        caption: "The line is the same all the way. Only the rails are new.",
      },
      it: {
        label: "Una linea si agita su e giù, poi entra fra due binari e corre dritta fino al bordo destro.",
        caption: "La linea è sempre la stessa. Di nuovo ci sono solo i binari.",
      },
    },
  },
  "the-token-cartel": {
    drawing: { wide: cartelDrawing(WIDE.width, HEIGHT, WIDE.weight), narrow: cartelDrawing(NARROW.width, HEIGHT, NARROW.weight) },
    words: {
      en: {
        label: "Seven thin lines, with dots waiting on them, converge on the one opening of a tall gate; a single line comes out on the other side.",
        caption: "Every line passes through one gate.",
      },
      it: {
        label: "Sette linee sottili, con i punti in attesa, convergono sull’unica apertura di un alto cancello; dall’altra parte esce una linea sola.",
        caption: "Tutte le linee passano da un solo cancello.",
      },
    },
  },
};

/** The opening of an article in a language, or none for the plain line. */
export const openingOf = (slug: string, lang: Lang): ArticleOpening | undefined => {
  const opening = OPENINGS[slug];
  return opening && { ...opening.drawing, ...opening.words[lang] };
};
