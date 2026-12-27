/* What every conversation miniature shares: the medallion behind the head
   and the timing of the replacement cels for mouth, eyelids and brows. */
import {Surface} from '../core/surface.js';
import {speech} from './catalog.js';

export const MINI_W = 52, MINI_H = 56;

export function miniature(stars) {
  const p = new Surface(MINI_W, MINI_H, 1);
  for (let y = 0; y < MINI_H; y++) for (let x = 0; x < MINI_W; x++) {
    const d = Math.hypot(x - 25, y - 29);
    if (d < 21 || (d < 26 && (x + y) % 2)) p.dot(x, y, 3);
  }
  for (const [x, y] of stars) p.stamp(x, y, '.7./7f7/.7.');
  return p;
}

// Frame -1 is a resting face with its eyes closed. blinkAt staggers actors.
export function expression(frame, blinkAt = 12) {
  return {
    blink: frame < 0 || frame % 26 === blinkAt,
    raise: frame % 28 >= 4 && frame % 28 <= 6 ? 1 : 0,
    mouth: frame < 0 ? 0 : speech[frame % speech.length],
  };
}
