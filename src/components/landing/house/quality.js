// How much the picture of the building asks of the graphics card. The building, its light and everything in it are the same at
// every level: what changes is how finely it is drawn, and which effects are laid over it. Like the graphics options of a game.
//
//   sharp    the most points for one of the page's pixels
//   shadow   how many points the sun's picture of the shadows is wide
//   lake     how finely the lake mirrors what is round it, as a share of the picture (0: only the sky)
//   floor    the same for the polished floors
//   light    how large the pictures of light are kept, as a share of what was worked out
//   probe    how finely glass and metal mirror the place they stand in
//   leaves   how many leaves a crown has, as a share
//   grass    how many blades of grass stand round the eye, in thousands
//   lens     what a camera does to a picture: contact shadows in `gaps` looks a point, the glow round lamps, and the shafts of
//            light in the air in `shafts` steps
//
// Each effect can also be switched on or off by itself, whatever the level (EFFECTS).
export const LEVELS = ['low', 'medium', 'high'];

const SETTINGS = {
  low: { sharp: 1.25, shadow: 2048, lake: 0, floor: 0, light: 1, probe: 128, leaves: 0.8, grass: 0, lens: null },
  medium: { sharp: 1.5, shadow: 3072, lake: 0.45, floor: 0.4, light: 1, probe: 256, leaves: 1, grass: 44, lens: { gaps: 8, glow: true, shafts: 0 } },
  high: { sharp: 2, shadow: 4096, lake: 0.6, floor: 0.55, light: 1, probe: 256, leaves: 1, grass: 110, lens: { gaps: 16, glow: true, shafts: 40 } }
};
/** A phone holds the picture close, so it stays sharper, and its lake keeps its mirror: the effects are what it leaves out, and half of the pictures' size. */
const IN_HAND = { sharp: 1.75, lake: 0.45, light: 0.5 };

/** What can be switched by itself. `on`: whether the settings have it. `off` and `least`: the settings without it, and with as much of it as it takes to see it. */
export const EFFECTS = {
  mirrors: { on: (q) => q.floor > 0, off: () => ({ floor: 0, lake: 0 }), least: (q) => ({ floor: q.floor || 0.4, lake: q.lake || 0.45 }) },
  gaps: { on: (q) => q.lens?.gaps > 0, off: (q) => ({ lens: { ...q.lens, gaps: 0 } }), least: (q) => ({ lens: { ...q.lens, gaps: q.lens?.gaps || 8 } }) },
  glow: { on: (q) => Boolean(q.lens?.glow), off: (q) => ({ lens: { ...q.lens, glow: false } }), least: (q) => ({ lens: { ...q.lens, glow: true } }) },
  shafts: { on: (q) => q.lens?.shafts > 0, off: (q) => ({ lens: { ...q.lens, shafts: 0 } }), least: (q) => ({ lens: { ...q.lens, shafts: q.lens?.shafts || 24 } }) },
  grass: { on: (q) => q.grass > 0, off: () => ({ grass: 0 }), least: (q) => ({ grass: q.grass || 44 }) }
};
/** Which effects settings have. */
export const effectsOf = (q) => Object.fromEntries(Object.entries(EFFECTS).map(([k, e]) => [k, e.on(q)]));
/** Settings with the effects switched as asked: { shafts: false, ... }; what is not named stays as the level has it. */
export const withEffects = (q, asked = {}) => {
  const out = Object.entries(EFFECTS).reduce((was, [k, e]) => (k in asked && asked[k] !== e.on(was) ? { ...was, ...(asked[k] ? e.least(was) : e.off(was)) } : was), q);
  const { gaps, glow, shafts } = out.lens || {};
  return q.lens || gaps || glow || shafts ? out : { ...out, lens: null };
};

const KEY = 'hope77.quality';
const OWN = 'hope77.effects';
/** What the visitor chose: a level, or 'auto'. */
export const chosen = () => {
  try {
    const kept = localStorage.getItem(KEY);
    return LEVELS.includes(kept) ? kept : 'auto';
  } catch (e) {
    return 'auto'; // private mode
  }
};
export const choose = (level) => {
  try {
    if (level === 'auto') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, level);
  } catch (e) {
    // private mode: it holds until the page is left
  }
};

/** The effects the visitor switched himself: { shafts: false, ... }. They hold until he picks a level. */
export const ownEffects = () => {
  try {
    const kept = JSON.parse(localStorage.getItem(OWN)) || {};
    return Object.fromEntries(Object.keys(EFFECTS).filter((k) => typeof kept[k] === 'boolean').map((k) => [k, kept[k]]));
  } catch (e) {
    return {};
  }
};
export const keepEffects = (own) => {
  try {
    if (Object.keys(own).length) localStorage.setItem(OWN, JSON.stringify(own));
    else localStorage.removeItem(OWN);
  } catch (e) {
    // private mode: it holds until the page is left
  }
};

/** The name of the graphics card, as far as the browser tells it. */
const cardOf = (renderer) => {
  try {
    const gl = renderer.backend.gl;
    if (gl) {
      const info = gl.getExtension('WEBGL_debug_renderer_info');
      return gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '';
    }
    const { vendor = '', architecture = '', description = '' } = renderer.backend.device?.adapterInfo || {};
    return `${vendor} ${architecture} ${description}`;
  } catch (e) {
    return '';
  }
};

/** The level that fits the device. Should it prove too much while walking, the picture gets coarser by itself (houseEngine.js). */
function fitting(renderer) {
  const hand = window.matchMedia('(pointer: coarse)').matches;
  const small = Math.min(window.innerWidth, window.innerHeight) < 600;
  if (hand || small || navigator.connection?.saveData) return 'low';
  const card = cardOf(renderer);
  if (/swiftshader|llvmpipe|software|basic render/i.test(card)) return 'low';
  if (/\b(rtx|gtx 1[06-9]|gtx 2|radeon rx|arc\(tm\) a|apple m\d+ (pro|max|ultra)|apple m[3-9])/i.test(card)) return 'high';
  return 'medium';
}

/** What to draw with: the level asked for, or the one that fits, and the effects switched by hand. */
export function settingsFor(asked, renderer, own = {}) {
  const level = LEVELS.includes(asked) ? asked : fitting(renderer);
  const hand = window.matchMedia('(pointer: coarse)').matches || Math.min(window.innerWidth, window.innerHeight) < 600;
  const thrifty = Boolean(navigator.connection?.saveData);
  return withEffects({ level, ...SETTINGS[level], ...(hand && level === 'low' && !thrifty ? IN_HAND : {}) }, own);
}
