// When every line is spoken. voice.json ({id: seconds}) comes from the cut recording; a line that is missing there is guessed from its text.
export function timing(LINES, VOICE, { GAP = .42, CHAPTER_GAP = 1.0, LEAD = .5, TAIL = 4.2, HOLD = {} } = {}) {
  const at = {}, end = {}, chapter = {}; let t = LEAD, prev = '';
  for (const [id, text] of LINES) {
    if (prev && prev !== id[0]) t += CHAPTER_GAP - GAP;
    if (prev !== id[0]) chapter[id[0]] = t - .35;
    prev = id[0]; at[id] = t; end[id] = t + (VOICE[id] ?? text.length / 12.5 + .15); t = end[id] + GAP + (HOLD[id] || 0);     // HOLD: extra seconds after a line, for the picture to finish
  }
  chapter.a = 0;
  return { at, end, chapter, TOTAL: Math.ceil((t + TAIL) * 30) / 30 };
}
