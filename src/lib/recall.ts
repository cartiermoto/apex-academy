/**
 * "Write it from memory": code whose blanks grow level by level.
 *
 *   {{1|text}}     hidden from level 1
 *   {{2|text}}     hidden from level 2
 *   {{2|a||b}}     "a" is the model answer, "b" is accepted too
 *
 * An alternative separator inside Apex code ("||" is also the OR operator) is
 * told apart by its spaces: the operator is always written " || ".
 */

export type RecallPart =
  | { kind: "code"; text: string }
  | { kind: "blank"; index: number; answers: string[] };

const MARK = /\{\{([12])\|([\s\S]*?)\}\}/g;
const ALT = /(?<! )\|\|(?! )/;

/** The complete code, as the student will have to write it. */
export function fullCode(source: string): string {
  return source.replace(MARK, (_, __, body: string) => body.split(ALT)[0]);
}

/** The code at a level: blanks up to it are hidden, the rest is shown. */
export function partsAt(source: string, level: 1 | 2): RecallPart[] {
  const out: RecallPart[] = [];
  let text = "";
  let last = 0;
  let index = 0;
  for (const m of source.matchAll(MARK)) {
    text += source.slice(last, m.index);
    last = m.index + m[0].length;
    const answers = m[2].split(ALT);
    if (Number(m[1]) > level) {
      text += answers[0];
      continue;
    }
    if (text) out.push({ kind: "code", text });
    text = "";
    out.push({ kind: "blank", index: index++, answers });
  }
  text += source.slice(last);
  if (text) out.push({ kind: "code", text });
  return out;
}

/**
 * Apex ignores case and extra spaces, so the comparison does too, except inside
 * quotes, where both matter. Curly quotes typed by a phone count as straight.
 */
function normalise(code: string): string {
  return code
    .replace(/[‘’]/g, "'")
    .trim()
    .replace(/;$/, "")
    .split(/('(?:\\.|[^'\\])*')/)
    .map((piece, i) =>
      i % 2
        ? piece
        : piece
            .toLowerCase()
            .replace(/\s+/g, " ")
            .replace(/ ?([^\w\s]) ?/g, "$1"),
    )
    .join("");
}

export function blankIsRight(typed: string, answers: string[]): boolean {
  const mine = normalise(typed);
  return mine !== "" && answers.some((a) => normalise(a) === mine);
}
