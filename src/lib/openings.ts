// The drawing at the top of an article, by slug: its argument, told with the line. An article without one opens on a line
// that wanders.
import { weighted, type ArticleOpening } from "@mrbogomips/theme/line";
import { box, dot, DRAWN, path, route, stop, type Point } from "@mrbogomips/theme/line/drawing";
import { cartelDrawing, harnessDrawing, skillDrawing } from "@mrbogomips/theme/line/samples";
import type { Lang } from "./languages";

interface Opening {
  readonly drawing: Pick<ArticleOpening, "wide" | "narrow">;
  readonly words: Readonly<Record<Lang, Required<Pick<ArticleOpening, "label" | "caption">>>>;
}

const HEIGHT = 330;
const WIDE = { width: 1440, weight: 11 } as const;
const NARROW = { width: 600, weight: 9 } as const;

const SERVICES = 12;

/** The distributed monolith: twelve separate boxes, and one line that has to go through every one of them. */
function servicesDrawing({ width, weight }: { readonly width: number; readonly weight: number }): string {
  const [first, last] = [width * 0.08, width * 0.84];
  const pitch = (last - first) / SERVICES;
  const side = pitch * 0.72;
  const [top, bottom] = [HEIGHT * 0.3, HEIGHT * 0.72];
  const centres = Array.from({ length: SERVICES }, (_, i) => ({ x: first + pitch * (i + 0.5), y: i % 2 === 0 ? bottom : top }));
  const turns = centres.flatMap(({ x, y }, i): Point[] => {
    const next = centres[i + 1];
    return next ? [[x + pitch / 2, y], [x + pitch / 2, next.y]] : [];
  });
  const boxes = centres.map(({ x, y }) => box(x - side / 2, y - side / 2, side, side, "bx"));
  const line = route([[-weight * 2, bottom], ...turns, [width + weight * 2, top]], pitch * 0.2);
  return weighted(weight, [...boxes, path(line, "ln draw", DRAWN), ...centres.map(({ x, y }) => stop(x, y, weight * 0.8)), dot(width * 0.89, top, weight * 1.5)].join(""));
}

const OPENINGS: Readonly<Record<string, Opening>> = {
  "when-to-use-microservices": {
    drawing: { wide: servicesDrawing(WIDE), narrow: servicesDrawing(NARROW) },
    words: {
      en: {
        label: "Twelve separate boxes on two levels. A single unbroken line goes up and down through every one of them before it comes out on the right.",
        caption: "Twelve boxes, one line through them all: still a monolith.",
      },
      it: {
        label: "Dodici riquadri separati su due livelli. Una sola linea continua sale e scende e li attraversa tutti prima di uscire a destra.",
        caption: "Dodici riquadri, una sola linea che li attraversa: è ancora un monolite.",
      },
    },
  },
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
