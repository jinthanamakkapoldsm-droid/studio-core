import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a0: .4, a1: .5, b0: .6, b1: .8, b2: .8, b3: .7, c0: .5, c1: .6, c2: .6, c3: .6, c4: .6, c5: .5, c6: .6, c7: .6, d0: .7, d1: .7, d2: .6, d3: .8, e0: .4, e1: .3 } });
