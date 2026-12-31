import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a0: .6, a1: .5, a2: .4, a3: .6, b0: .4, b1: .5, b2: .7, c0: .5, c1: .5, c2: .7, d0: .5, d1: .4, d2: .8, d3: .5, d4: .7, d5: .8, d6: .6, e0: .8, e1: .8, f0: .4, f1: .4 } });
