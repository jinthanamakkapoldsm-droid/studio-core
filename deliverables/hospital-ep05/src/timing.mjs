import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a0: .3, a1: .6, a2: .3, b0: .2, b1: .9, c0: .5, c1: .7, c2: .6, c3: .8, c4: 1.0, d0: .3, d1: .4, d2: .7, d3: .9, d4: .9, e0: 1.0, e1: 1.1, e2: 1.2, f0: .4, f1: 1.2, f2: .8, f3: .4 } });
