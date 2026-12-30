import { LINES } from './lines.mjs';
import VOICE from './voice.json' with { type: 'json' };
import { timing } from '../../hospital-series/engine/timing.mjs';
export const { at, end, chapter, TOTAL } = timing(LINES, VOICE, { HOLD: { b1: 1.2, d2: 1.6, e4: 1.0, f2: .6, f3: .8, g2: 1.0, h1: 1.6 } });
