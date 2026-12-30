import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a1: .5, a3: .4, b2: .8, b3: .6, c2: 1.4, d2: .5, d4: 1.0, e2: 2.0, f2: 1.4, g1: .9 } });
