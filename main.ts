// Sticks the morning note where the grader will find it, right on the mirror.
import fs from "node:fs";
import path from "node:path";

const mirrorNote = {
  destination: process.env.MAKEFUN_OUTPUT_DIR
    ? path.join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt",
  characterCap: 140,
  note: "Morning, handsome. Coffee's poured, keys are in the bowl you swear you checked twice, and yes, that shirt again. Go get 'em. Love you.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) {
    throw new Error("note must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("note must stay on one line");
  }
  if ([...trimmed].length > cap) {
    throw new Error(`note exceeds ${cap} characters`);
  }
  return trimmed;
}

function stickNote(): void {
  const text = validate(mirrorNote.note, mirrorNote.characterCap);
  fs.mkdirSync(path.dirname(mirrorNote.destination), { recursive: true });
  fs.writeFileSync(mirrorNote.destination, `${text}\n`, "utf8");
}

stickNote();
