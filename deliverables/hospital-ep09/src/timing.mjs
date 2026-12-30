import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a0: .5, a1: .8, b0: .4, b1: .5, b2: .5, b3: 1.0, c0: .4, c1: .6, c2: 1.3, c3: .6, d0: .8, d1: .5, d2: .9, d3: .7, e0: .6, e1: .9, e2: .8, e3: .5, e4: .8, f0: .5, f1: .5, f2: .5 } });
