import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a0: .4, a1: .8, a2: .3, a3: .6, b0: .3, b1: .7, b2: .4, b3: .7, b4: .4, b5: .6, c0: .4, c1: .4, c2: .8, d0: .5, d1: .5, d2: .9, d3: .6, d4: .7, e0: .6, e1: 1.1, e2: 1.2, f0: .5, f1: .3 } });
