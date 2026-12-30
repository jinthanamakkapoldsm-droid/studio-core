import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a0: .3, a1: .3, a2: .9, b0: .2, b1: .7, b2: .4, b3: .4, b4: 1.0, c0: .8, c1: .6, c2: 1.2, d0: .6, d1: .5, d2: 2.2, e0: .2, e1: .8, e2: 1.0, e3: .8, f0: .5, f1: 1.0, f2: .3, f3: .4 } });
