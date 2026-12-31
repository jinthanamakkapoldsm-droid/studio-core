import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a0: .4, a1: .5, a2: .6, b0: .5, b1: .7, b2: .7, c0: .5, c1: .4, c2: .7, c3: .6, c4: .7, c5: .8, c6: .6, d0: .7, d1: .6, d2: .6, d3: .5, e0: .5, e1: .9, e2: .4 } });
