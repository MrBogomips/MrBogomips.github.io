// What the drawing of each project does: its idea, acted out. One of the turns at random, each back to where it began.
import { moves, PROJECT_FIGURE, route, type Beat, type Point, type Turn } from "@mrbogomips/theme/line/drawing";

const { middle: M, start: A, end: Z } = PROJECT_FIGURE;
const { go, lean, pulse, round, visit, way } = moves;

/** The dot alone: out by the right edge, in again from the left. */
const alone = (out: readonly Point[], back: readonly Point[], times: readonly [number, number, number], ease?: Beat["ease"]): Turn =>
  ({ dot: round(out, back, ...times, ease) });

// claude-plugins: one door, six plugins; a request comes in, takes one off its shelf and leaves with it.
const plugin = (i: number): Turn => {
  const y = M + [-75, -45, -15, 15, 45, 75][i]!;
  return { guest: visit(way([[150, M], [150, y], [290, y], [290, M]], 18), [0, 3000]), [`p${i}`]: pulse(1450, 1.8) };
};

// skills: one is taken off its hook while the one in use goes back down to the line.
const pick = (x: number): Turn => ({
  dot: lean([0, M - 54], 0, 2300, 600),
  [`s${x}`]: [{ at: [500, 1300], by: [0, 54 - 186], scale: 1.35 }, { at: [2200, 3000], by: [0, 0], scale: 1 }],
});

// kb-fx: a tune; each key goes down as the dot lands on it.
const KEYS = [83, 139, 195, 251, 307];
const HOP_MS = 420;
const tune = (notes: readonly number[]): Turn => {
  const played = [2, ...notes, 2];
  const beats: Record<string, Beat[]> = { dot: [] };
  played.slice(1).forEach((key, i) => {
    const [from, to] = [i * HOP_MS, (i + 1) * HOP_MS];
    const [x0, x1] = [KEYS[played[i]!]!, KEYS[key]!];
    beats.dot!.push({ at: [from, to], along: `M${x0} 142 Q${(x0 + x1) / 2} ${x0 === x1 ? 112 : 96} ${x1} 142`, ease: "even" });
    (beats[`k${played[i]!}`] ??= []).push({ at: [from, from + 160], by: [0, played[i] === 2 ? -13 : 0] });
    (beats[`k${key}`] ??= []).push({ at: [to - 90, to], by: [0, key === 2 ? 0 : 13] });
  });
  return beats;
};

// model-router: a small task on the thin line, a middling one straight on, a heavy one on the thick line.
const task = (level: number | undefined, scale: number, lasts: number): Turn => ({
  task: visit(way(level === undefined ? [] : [[130, M], [130, level], [290, level], [290, M]]), [0, lasts], scale),
  gate: pulse(lasts * 0.24, 1.3),
});

const THRASH: readonly Point[] = [[30, M], [30, 45], [66, 45], [66, 210], [102, 210], [102, 60], [138, 60], [138, 180], [174, 180], [174, M]];
const VOICE: readonly Point[] = [[40, M], [40, 105], [75, 105], [75, 150], [110, 150], [110, 70], [150, 70], [150, 195], [195, 195], [195, 45]];
const STAIRS: readonly Point[] = [[70, M], [70, 99], [130, 99], [130, 73], [190, 73], [190, 47]];
const QUESTION: readonly Point[] = [[150, M], [150, 40], [250, 40], [250, 110], [205, 110], [205, 160]];
const HOMEWARD: readonly Point[] = [[300, M], [300, 48], [205, 48]];
const third = (y: number): Beat[] => visit(route([[90, M], [120, M], [120, y], [280, y], [280, M], [310, M]]), [900, 2900]);
const writes = (i: number, from: number): Record<string, Beat[]> => Object.fromEntries(["head", "row"].map((name, n) =>
  [`${name}${i}`, [{ at: [from, from + 200], show: 0 }, { at: [from + 500 + n * 300, from + 800 + n * 300], show: 1 }]]));

export const TURNS: Readonly<Record<string, readonly Turn[]>> = {
  "claude-plugins": [0, 1, 2, 3, 4, 5].map(plugin),
  // It thrashes for as long as nothing holds it, then the rails take it straight through.
  "harness-maker": [{ dot: [...round([[280, M]], [...THRASH, [280, M]], 0, 500, 4300, "even")] }],
  skills: [70, 135, 265, 330].map(pick),
  "eng-skills": [
    alone([[226, 47], [262, 47], [262, M]], [...STAIRS, [226, 47]], [0, 1300, 3800]),
    // It tries the step that is not there yet, and comes back.
    { dot: [go([[226, 47], [306, 47]], [0, 900]), go([[306, 47], [226, 47]], [1200, 2100])] },
  ],
  "sec-skills": [alone([[200, M]], [[200, M]], [0, 900, 1800])],
  "ui-skills": [alone([[200, M]], [[200, M]], [0, 900, 1800])],
  "ops-skills": [{ dot: [go([[200, M], [280, M], [280, 50], [120, 50], [120, M], [200, M]], [0, 3200])] }],
  "pm-skills": [
    // Today moves on, from the start of the plan.
    { dot: [{ at: [0, 700], by: [-230, 0] }, { at: [900, 3600], by: [0, 0], ease: "even" }], today: [{ at: [0, 700], by: [-230, 0] }, { at: [900, 3600], by: [0, 0], ease: "even" }] },
    // One activity slips, and the one that waits for it slips too.
    { b0: lean([40, 0], 0, 2400), b1: lean([40, 0], 350, 2600), b2: lean([30, 0], 700, 2800), dot: pulse(1500) },
  ],
  "skill-maker": [
    // It goes back, tries the long way, thinks better of it and goes straight.
    { dot: [go([[200, M], [80, M]], [0, 700]), go([[80, M], [80, 45], [170, 45], [170, 70]], [800, 2000]), go([[170, 70], [170, 45], [80, 45], [80, M]], [2400, 3200]), go([[80, M], [200, M]], [3300, 3800])] },
    alone([[200, M]], [[200, M]], [0, 900, 1800]),
  ],
  "personal-voice": [alone([[217, 45], [240, 45], [240, 165], [280, 165], [280, 100], [320, 100], [320, M]], [...VOICE, [217, 45]], [0, 1700, 4600], "even")],
  "session-hub": [
    // The child reports to its master, who gives the other one its work.
    {
      dot: [go([[235, 186], [110, 186], [110, M], [80, M]], [0, 1100]), go([[80, M], [110, M], [110, 186], [235, 186]], [2700, 3800])],
      master: pulse(1100, 1.3),
      word: visit(route([[80, M], [110, M], [110, 64], [235, 64]]), [1400, 2500]),
      child: pulse(2450, 1.7),
    },
    // It works up to the edges of its own area, never past them.
    { dot: [go([[235, 186], [304, 186]], [0, 600]), go([[304, 186], [166, 186]], [650, 1650]), go([[166, 186], [235, 186]], [1700, 2300])] },
  ],
  "model-router": [task(48, 1.5, 3400), task(undefined, 1.05, 2000), task(202, 0.65, 1800)],
  "agent-orchestration": [{
    dot: [...round([[255, 190], [310, 190], [310, M]], [[90, M], [90, 60], [200, 60], [200, 190], [255, 190]], 0, 1000, 3400), ...pulse(3400, 1.2)],
    mate: visit(route([[60, M], [90, M], [90, 190], [200, 190], [200, 60], [310, 60], [310, M], [340, M]]), [1300, 3700]),
    start: pulse(1300, 1.25), b: pulse(1900), a: pulse(2300), c: pulse(2850), end: pulse(3650, 1.25),
  }],
  // The first one gets its answer and goes; the others move up, and a new one joins the queue.
  "herdr-tools": [{
    gate: [{ at: [0, 300], tall: 0.15 }, { at: [900, 1200], tall: 1 }],
    dot: [go([[262, M], [Z, M]], [250, 1100]), { at: [940, 1100], show: 0 }, { at: [1100, 1140], by: [0, 0] }, { at: [2300, 2500], show: 1 }],
    q210: [{ at: [1100, 1600], by: [52, 0], scale: 1.2 }],
    q170: [{ at: [1250, 1750], by: [40, 0] }],
    q130: [{ at: [1400, 1900], by: [40, 0] }],
    q90: [{ at: [1550, 2050], by: [40, 0] }],
    last: [go([[A, M], [90, M]], [1700, 2500]), { at: [1700, 1860], show: 1 }],
  }],
  askstage: [
    // The question is asked: the line writes it, and the dot falls under it.
    { dot: [{ at: [0, 250], show: 0 }, { at: [250, 290], by: [0, 208 * -1] }, go([[A, M], ...QUESTION], [300, 2300]), { at: [300, 460], show: 1 }, { at: [2300, 2650], by: [0, 0], ease: "fall" }, ...pulse(2660, 1.2)] },
    // The answer goes on along the line.
    { dot: [{ at: [0, 350], by: [0, 160 - 208] }, ...round([[205, 160], [330, 160], [330, M]], QUESTION, 350, 1500, 3600), { at: [3600, 3950], by: [0, 0], ease: "fall" }] },
  ],
  // It writes one sheet, then the other.
  artifacts: [{ dot: [{ at: [0, 300], by: [-36, 0] }, { at: [1500, 2000], by: [36, 0] }, { at: [3100, 3400], by: [0, 0] }], ...writes(0, 250), ...writes(1, 1950) }],
  // The prompt waits, a line of text, and off it goes.
  "zsh-claude-oneshot": [{
    prompt: [{ at: [0, 250], show: 0.25 }, { at: [500, 750], show: 1 }, { at: [1000, 1250], show: 0.25 }, { at: [1400, 1500], show: 1 }],
    rush: [{ at: [0, 200], show: 0 }, { at: [1550, 1650], show: 1 }],
    dot: [go([[320, M], [Z, M]], [0, 350], "fall"), { at: [250, 350], show: 0 }, go([[185, M], [320, M]], [1500, 1950]), { at: [1500, 1560], show: 1 }],
  }],
  // From the error back to the rule behind it, then on again.
  kaizen: [{
    dot: [{ at: [0, 900], along: route([[205, 48], [110, 48], [110, M]], 34) }, go([[110, M], [300, M]], [1300, 2300]), { at: [2700, 3600], along: route(HOMEWARD, 34) }],
    rule: pulse(900, 1.4), error: pulse(2300, 1.4),
  }],
  monads: [
    alone([[210, 195], [270, 195], [270, M]], [[150, M], [150, 195], [210, 195]], [0, 1200, 2900]),
    { fine: visit(way(), [0, 2000]), switch: pulse(560, 1.35) },
  ],
  localization: [{
    up: visit(route([[A, 175], [200, 175], [200, 75], [Z, 75]], 50), [0, 2800]),
    down: visit(route([[A, 75], [200, 75], [200, 175], [Z, 175]], 50), [0, 2800]),
    dot: pulse(1300, 1.35),
  }],
  // The sum comes in, divides by three, and what is left over goes its own way, in sight.
  moneta: [{
    whole: visit(`M${A} ${M} H90`, [0, 900]), sum: pulse(800, 1.35),
    third0: third(60), third1: visit(`M90 ${M} H310`, [900, 2900]), third2: third(180),
    dot: [{ at: [0, 200], show: 0 }, go([[90, M], [120, M], [120, 180], [180, 180], [180, 222], [258, 222]], [900, 2700], undefined, 16), { at: [900, 1060], show: 1 }],
  }],
  "kb-fx": [tune([1, 0, 1, 3, 4, 3]), tune([4, 3, 1, 0, 3]), tune([2, 1, 3, 0, 4])],
};
