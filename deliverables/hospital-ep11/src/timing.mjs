import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { a2: .2, a3: .5, a4: .5, a5: .3, b1: .5, b2: .5, c0: .3, c1: .3, c2: .5, c3: .9, c4: .7, d0: .5, d2: .3, d3: .4, d4: .3, e0: .3, e1: .3 } });
