import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a0: .5, a1: .5, a2: .5, a3: .6, b0: .5, b1: .6, b2: .5, b3: .6, c0: .9, c1: .5, c2: .6, c3: .6, c4: .6, d0: .5, d1: .6, d2: .6, d3: .7, e0: .8, e1: .9, f0: .5, f1: .4 } });
