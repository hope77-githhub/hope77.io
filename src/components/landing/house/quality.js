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
//   soft     with how many looks the edge of a shadow is drawn that grows wider the further off is what throws it (0: alike everywhere)
//   lens     what a camera does to a picture: contact shadows in `gaps` looks a point, light that is thrown on in `bounce` directions, shafts of light in the
//            air in `shafts` steps, and what moves past smeared in `smear` looks; the glow round lamps and the film are always there
//
// Before all of them comes 'photo': the building is not drawn at all, but shown in photographs of every place (housePhotos.js). That is what a phone
// or a tablet gets by itself: it has neither the memory nor the strength to spare.
export const LEVELS = ['photo', 'low', 'medium', 'high'];

const SETTINGS = {
  low: { sharp: 1.25, shadow: 2048, lake: 0, floor: 0, light: 1, probe: 128, leaves: 0.8, grass: 0, soft: 0, lens: null },
  medium: { sharp: 1.5, shadow: 3072, lake: 0.45, floor: 0.4, light: 1, probe: 256, leaves: 1, grass: 44, soft: 14, lens: { gaps: 8, bounce: 0, shafts: 18, smear: 8 } },
  high: { sharp: 2, shadow: 4096, lake: 0.6, floor: 0.55, light: 1, probe: 512, leaves: 1, grass: 125, soft: 26, lens: { gaps: 16, bounce: 2, shafts: 40, smear: 12 } }
};
/** A phone holds the picture close, so it stays sharper, and its lake keeps its mirror: the effects are what it leaves out, and half of the pictures' size. */
const IN_HAND = { sharp: 1.75, lake: 0.45, light: 0.5 };

const KEY = 'hope77.quality';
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

/** Whether what was chosen means photographs on this device. */
export const inPictures = (asked) => asked === 'photo' || (asked === 'auto' && (window.matchMedia('(pointer: coarse)').matches || Boolean(navigator.connection?.saveData)));

/**
 * The name of the graphics card, as far as the browser tells it. The new way to the card (WebGPU) only tells its family, as in "amd rdna-4",
 * which a small one that is part of the processor may share with a large one. The old way (WebGL) tells the name itself, so that is asked as well.
 */
const cardOf = (renderer) => {
  const nameFrom = (gl) => {
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    return gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '';
  };
  try {
    if (renderer.backend.gl) return nameFrom(renderer.backend.gl);
    const { vendor = '', architecture = '', description = '' } = renderer.backend.device?.adapterInfo || {};
    let name = '';
    const gl = document.createElement('canvas').getContext('webgl2', { powerPreference: 'high-performance' });
    if (gl) {
      name = nameFrom(gl);
      gl.getExtension('WEBGL_lose_context')?.loseContext(); // a page may only hold a few of them
    }
    return `${vendor} ${architecture} ${description} ${name}`;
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

/** What to draw with: the level asked for, or the one that fits. */
export function settingsFor(asked, renderer) {
  const level = SETTINGS[asked] ? asked : fitting(renderer);
  const hand = window.matchMedia('(pointer: coarse)').matches || Math.min(window.innerWidth, window.innerHeight) < 600;
  const thrifty = Boolean(navigator.connection?.saveData);
  const out = { level, ...SETTINGS[level], ...(hand && level === 'low' && !thrifty ? IN_HAND : {}) };
  // a browser that only has the old way to the graphics card takes too long to get the light that is thrown on ready
  return out.lens && !renderer.backend.isWebGPUBackend ? { ...out, lens: { ...out.lens, bounce: 0 } } : out;
}
