import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a0: .4, a1: .3, a2: .5, a3: .8, b0: 1.0, b1: .3, b2: .8, c0: .5, c1: 1.0, d0: .5, d1: 1.7, e0: .3, e1: .6, e2: .6, e3: .8, f0: .3, f1: .9, f2: 1.1, f3: 1.2, f4: .8, g0: .8, g1: .3 } });
