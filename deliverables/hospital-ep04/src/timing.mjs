import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a0: .3, a1: .9, a2: .8, a3: .2, b0: .7, b1: .5, b2: .3, b3: .9, c0: .2, c1: .3, c2: .3, c3: .8, c4: .8, d0: .4, d1: .9, d2: 1.1, d3: .9, d4: .9, e0: .1, e1: .8, e2: .7, f0: .5, f1: 1.0, f2: .9 } });
