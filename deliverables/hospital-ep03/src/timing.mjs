import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a0: .3, b0: .5, b1: .6, b2: .7, b3: .4, c1: .7, c2: 1.0, d0: .4, d1: .9, d2: .2, d3: .8, e0: .3, e1: 1.1, e2: .8, f1: .8, f2: .5, g0: .3, g1: 1.0, g2: .9 } });
