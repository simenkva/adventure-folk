/* Reading and writing saved actors. Loaded files are untrusted, so only known
   wardrobe options and well-formed pixel edits get through. */
import {W, H, ANIMS, OPTIONS, normalize} from './catalog.js';
import {reading} from './performance.js';

const FORMAT = 'Adventure Folk 2D';
const CEL_KEY = new RegExp(`^(${Object.keys(ANIMS).join('|')})-[0-7]-[0-9]{1,2}$`);

// Manual retouches are stored sparsely per cel: {"walk-1-3": {pixelIndex: ink}}.
export const celKey = (anim, dir, frame) => `${anim}-${dir}-${frame}`;

export const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'folk';

export const toActorFile = (recipe, palette) => ({format: FORMAT, palette, recipe});

function cleanEdits(source) {
  const edits = {};
  for (const [id, patch] of Object.entries(source)) {
    if (!CEL_KEY.test(id) || !patch) continue;
    edits[id] = {};
    for (const [pixel, ink] of Object.entries(patch)) {
      const inkOK = Number.isInteger(ink) && (ink === 255 || (ink >= 0 && ink < 16));
      if (/^\d{1,4}$/.test(pixel) && +pixel < W * H && inkOK) edits[id][pixel] = ink;
    }
  }
  return edits;
}

// Accepts a saved actor, an exported atlas or a bare recipe. Throws on others.
export function parseActorFile(text) {
  const file = JSON.parse(text), source = file.recipe || file.meta?.recipe || file;
  if (!source || !OPTIONS.cut.includes(source.cut)) throw Error('Not an Adventure Folk actor');
  const recipe = normalize(source);
  if (source.edits && typeof source.edits === 'object') recipe.edits = cleanEdits(source.edits);
  const loaded = {recipe, palette: (file.palette || file.meta?.palette) === 'EGA' ? 'EGA' : 'Storybook'};
  if (file.meta?.performance) loaded.performance = reading(file.meta.performance);
  return loaded;
}
