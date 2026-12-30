import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a0: 1.0, a1: .5, a2: .4, b0: .5, b1: .6, b2: .5, b3: 1.0, b4: .7, c0: .5, c1: .8, c2: 1.0, c3: 1.0, d0: .5, d1: 1.0, d2: .8, e0: .7, e1: 1.2, e2: 1.0, f0: .6, f1: .3 } });
