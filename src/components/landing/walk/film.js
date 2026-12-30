// Draws the walk's pictures on its canvas. The film has a picture every few centimetres of the way, which is
// too few for an even movement: shown one after another they stand still for several frames and then jump.
// So every picture comes with how far away everything in it is, and with where the camera stood. From that a
// picture can be seen from a place a little beside its own: it is laid on a fine net, and every knot of the net
// goes to where that point of the room appears from there. For a place between two pictures both are moved to
// it and one fades into the other. What one of them does not show, because something stood in front of it, is
// torn open in its net, and there the other one is taken.
// The floor plan's picture has more to it: wind and water, see breath.js.
import { BREATH, CHANCE, chance } from './breath';

/** A picture may go on past its own frame: `more` are the edges it goes to, left, top, right and bottom, in shares of the frame. */
const FRAME = [0, 0, 1, 1];
/** Where the whole of a picture lies when its frame lies at `box`. */
export const grown = ({ x, y, w, h }, [l, t, r, b] = FRAME) => ({ x: x + l * w, y: y + t * h, w: (r - l) * w, h: (b - t) * h });
/** The view of a camera (see `between`) that sees the whole of it. */
const widened = (view, [l, t, r, b] = FRAME) => {
  const [L, R, D, U] = view.slice(12);
  return [...view.slice(0, 12), L + l * (R - L), L + r * (R - L), U - b * (U - D), U - t * (U - D)];
};

/** Textures that stay on the graphics card: the two in use, and a few for turning round. */
const KEPT = 6;

const FLAT = `#version 300 es
in vec2 corner;
uniform vec4 box; // left, top, width, height, in shares of the canvas
uniform float spread;
out vec2 at;
void main() {
  vec2 p = mix(box.xy + corner * box.zw, corner, spread);
  at = (p - box.xy) / box.zw;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 1.0, 1.0);
}`;

const NET = `#version 300 es
precision highp float;
uniform highp sampler2D depth; // 1 / distance, as a share of the nearest one
uniform vec4 box;
uniform float nearest;
uniform mat3 turn;             // from a place in the picture to where it is seen from the other place, were it endlessly far away
uniform vec3 move;             // and how much further that goes for a thing one metre away
out vec2 at;
void main() {
  ivec2 knots = textureSize(depth, 0);
  ivec2 k = ivec2(gl_VertexID % knots.x, gl_VertexID / knots.x);
  at = vec2(k) / vec2(knots - 1);
  float near = texelFetch(depth, k, 0).r;
  vec3 q = turn * vec3(at, 1.0) + move * (near * nearest);
  vec2 p = box.xy + q.xy / max(q.z, 0.05) * box.zw;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.98 - near * 1.96, 1.0);
}`;

/** The colour at a place of the picture: as it was rendered, or alive. */
const AS_IT_IS = 'vec3 alive(vec2 at) { return texture(picture, at, -0.6).rgb; }';

const PICTURE = (alive) => `#version 300 es
precision highp float;
in vec2 at;
uniform sampler2D picture;
${alive}
uniform float alpha;
uniform float dim;
uniform float tone;       // what the picture fades towards where it is dimmed: 0 the dark, 1 the light
out vec4 colour;
void main() {
  colour = vec4(mix(vec3(tone), alive(at), dim), 1.0) * alpha;
}`;

const MOVED = (alive) => `#version 300 es
precision highp float;
in vec2 at;
uniform sampler2D picture;
${alive}
uniform sampler2D under;  // the earlier picture, moved already; its alpha says how far it can be trusted
uniform vec2 size;        // of the whole picture, in the canvas's pixels
uniform float part;       // how much of this picture there is: below 0 it is the first one, kept for the second
uniform float dim;
uniform float tone;       // what the picture fades towards where it is dimmed: 0 the dark, 1 the light
out vec4 colour;
void main() {
  vec3 c = alive(at);
  // where the net is torn open, a few of the picture's pixels cover many of the canvas's
  vec2 x = dFdx(at) * size;
  vec2 y = dFdy(at) * size;
  float whole = clamp(abs(x.x * y.y - x.y * y.x), 0.0, 1.0);
  float trust = max(whole * whole * whole, 0.008);
  if (part < 0.0) {
    colour = vec4(c, trust);
    return;
  }
  vec4 a = texelFetch(under, ivec2(gl_FragCoord.xy), 0);
  float wa = a.a * (1.0 - part);
  float wb = trust * part;
  colour = vec4(mix(vec3(tone), (a.rgb * wa + c * wb) / (wa + wb), dim), 1.0);
}`;

/** Puts the kept first picture on the canvas, for the places the second one does not reach. */
const COPY = `#version 300 es
precision highp float;
uniform sampler2D under;
uniform float dim;
uniform float tone;       // what the picture fades towards where it is dimmed: 0 the dark, 1 the light
out vec4 colour;
void main() {
  colour = vec4(mix(vec3(tone), texelFetch(under, ivec2(gl_FragCoord.xy), 0).rgb, dim), 1.0);
}`;

/**
 * What a camera sees of a picture taken by another one. A view is the camera's three axes, its place, and the
 * picture's edges one metre in front of it (left, right, bottom, top): 16 numbers.
 */
function between(a, b) {
  const [l, r, d, u] = a.slice(12);
  const [L, R, D, U] = b.slice(12);
  const dot = (i, v) => b[i * 3] * v[0] + b[i * 3 + 1] * v[1] + b[i * 3 + 2] * v[2];
  // from what the second camera sees at (x, y, z) to a place in its picture, still to be divided by the last number
  const seen = ([x, y, z]) => [(x + L * z) / (R - L), (-U * z - y) / (U - D), -z];
  const into = (v) => seen([dot(0, v), dot(1, v), dot(2, v)]);
  const axis = (x, y, z) => [0, 1, 2].map((k) => a[k] * x + a[3 + k] * y + a[6 + k] * z);
  return {
    turn: [...into(axis(r - l, 0, 0)), ...into(axis(0, d - u, 0)), ...into(axis(l, u, -1))],
    move: into([a[9] - b[9], a[10] - b[10], a[11] - b[11]])
  };
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {() => void} onLost   the pictures have to be drawn again
 * @returns {{ blends: boolean, resize: Function, clear: Function, put: Function, forget: Function, close: Function }}
 *   put(earlier, later, part, box, how) draws one picture ({ key, picture, depth, nearest, view, more, live }), or two seen from `how.from`
 *   breathes(garden) puts what the wind and the water need on the graphics card, a little at every call, and answers whether all of it is there
 */
export function createFilm(canvas, onLost) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: true, stencil: false });
  return gl ? withWebgl(gl, canvas, onLost) : withCanvas(canvas.getContext('2d'), canvas);
}

function withWebgl(gl, canvas, onLost) {
  const textures = new Map(); // key -> { picture, depth }
  let programs = {};
  const nets = new Map(); // the triangles between the knots, for every size of net: { buffer, count }
  const gardens = new Map(); // key -> what moves in the plan's picture: { ground, shade, leaves, maps }
  let dice = null; // see breath.js
  let making = {}; // the programs that are being made for it
  let dusk = null; // the picture of the evening's film that was put on the card last: { texture, el, time }
  let kept = null; // where the first picture waits for the second: { frame, texture, depth, w, h }
  let W = 1;
  let H = 1;
  let px = 1;

  /** Has a program made; the browser may do that beside the page. */
  const begin = (vertex, fragment) => {
    const program = gl.createProgram();
    gl.bindAttribLocation(program, 0, 'corner');
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment]
    ]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, source);
      gl.compileShader(s);
      gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    return program;
  };
  const beside = gl.getExtension('KHR_parallel_shader_compile');
  const made = (program) => !beside || gl.isContextLost() || gl.getProgramParameter(program, beside.COMPLETION_STATUS_KHR);
  /** Makes a program ready for use, and waits for it if it is not made yet. */
  const finish = (program, units) => {
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      if (!gl.isContextLost()) console.error(gl.getProgramInfoLog(program));
      return { program: null, at: {} };
    }
    gl.useProgram(program);
    const at = {};
    for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
      const { name } = gl.getActiveUniform(program, i);
      at[name] = gl.getUniformLocation(program, name);
      if (name in units) gl.uniform1i(at[name], units[name]);
    }
    return { program, at };
  };
  const build = (vertex, fragment, units) => finish(begin(vertex, fragment), units);
  const UNITS = { picture: 0, depth: 1, under: 2, ground: 3, shade: 4, leaves: 5, maps: 6, chance: 7, dusk: 8 };
  const PARTS = ['ground', 'shade', 'leaves', 'maps'];
  const start = () => {
    textures.clear();
    nets.clear();
    kept = null;
    gardens.clear();
    dice = null;
    making = {};
    dusk = null;
    programs = { flat: build(FLAT, PICTURE(AS_IT_IS), UNITS), net: build(NET, MOVED(AS_IT_IS), UNITS), copy: build(FLAT, COPY, UNITS) };
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthFunc(gl.LEQUAL);
  };

  const texture = (fill, small, large = small, edge = gl.CLAMP_TO_EDGE) => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    fill();
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, small);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, large);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, edge);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, edge);
    return t;
  };
  const drop = (key) => {
    const t = textures.get(key);
    gl.deleteTexture(t.picture);
    if (t.depth) gl.deleteTexture(t.depth);
    textures.delete(key);
  };
  const loaded = ({ key, picture, depth, more }) => {
    let t = textures.get(key);
    if (t) {
      // last in the list is the one used last
      textures.delete(key);
      textures.set(key, t);
      return t;
    }
    gl.activeTexture(gl.TEXTURE0);
    t = {
      picture: texture(
        () => {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, picture);
          gl.generateMipmap(gl.TEXTURE_2D);
        },
        gl.LINEAR_MIPMAP_LINEAR,
        gl.LINEAR,
        more ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE // the water and the garden go on where such a picture ends
      ),
      depth: depth && texture(() => gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, depth), gl.NEAREST)
    };
    textures.set(key, t);
    return t;
  };
  const bind = (unit, t) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
  };
  const net = (w, h) => {
    const size = `${w} ${h}`;
    const made = nets.get(size);
    if (made) {
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, made.buffer);
      return made.count;
    }
    const at = new Uint32Array((w - 1) * (h - 1) * 6);
    let n = 0;
    for (let y = 0; y < h - 1; y++) {
      for (let x = 0; x < w - 1; x++) {
        const i = y * w + x;
        at.set([i, i + 1, i + w, i + 1, i + w + 1, i + w], n);
        n += 6;
      }
    }
    const buffer = gl.createBuffer();
    nets.set(size, { buffer, count: n });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, at, gl.STATIC_DRAW);
    return n;
  };
  const forgetKept = () => {
    if (!kept) return;
    gl.deleteFramebuffer(kept.frame);
    gl.deleteTexture(kept.texture);
    gl.deleteRenderbuffer(kept.depth);
    kept = null;
  };
  const keep = () => {
    const w = canvas.width;
    const h = canvas.height;
    if (kept?.w === w && kept.h === h) return;
    forgetKept();
    gl.activeTexture(gl.TEXTURE2);
    kept = { w, h, frame: gl.createFramebuffer(), depth: gl.createRenderbuffer(), texture: texture(() => gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h), gl.NEAREST) };
    gl.bindFramebuffer(gl.FRAMEBUFFER, kept.frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, kept.texture, 0);
    gl.bindRenderbuffer(gl.RENDERBUFFER, kept.depth);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, kept.depth);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };
  /** The programs that know of the wind are made when it is there for the first time. One thing at a call: none of it may hold up the page. */
  const breathes = (garden) => {
    if (gl.isContextLost()) return false;
    if (!dice) {
      gl.activeTexture(gl.TEXTURE7);
      dice = texture(() => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, CHANCE, CHANCE, 0, gl.RGBA, gl.UNSIGNED_BYTE, chance()), gl.LINEAR, gl.LINEAR, gl.REPEAT);
      making = { flatLive: begin(FLAT, PICTURE(BREATH)), netLive: begin(NET, MOVED(BREATH)) };
      return false;
    }
    let there = gardens.get(garden.key);
    if (!there) gardens.set(garden.key, (there = {}));
    const part = PARTS.find((k) => !there[k]);
    if (part) {
      gl.activeTexture(gl.TEXTURE3);
      there[part] = texture(
        () => {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, garden[part]);
          gl.generateMipmap(gl.TEXTURE_2D);
        },
        gl.LINEAR_MIPMAP_LINEAR,
        gl.LINEAR
      );
      return false;
    }
    const name = Object.keys(making)[0];
    if (!name) return Boolean(programs.flatLive.program && programs.netLive.program);
    if (!made(making[name])) return false;
    programs[name] = finish(making[name], UNITS);
    delete making[name];
    if (programs[name].program) tryOut(programs[name], there);
    return false;
  };
  /** Draws nothing with a program, so that the graphics card has it ready when it is needed on the way. */
  const tryOut = ({ program, at }, there) => {
    keep();
    gl.useProgram(program);
    [0, 1, 2, 8].forEach((unit) => bind(unit, dice));
    PARTS.forEach((k, i) => bind(3 + i, there[k]));
    bind(7, dice);
    gl.uniform4f(at.box, 0, 0, 0, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, kept.frame);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  const scrap = (key) => {
    Object.values(gardens.get(key)).forEach((t) => gl.deleteTexture(t));
    gardens.delete(key);
  };
  /** The film's picture of this moment, on the card. */
  const filmed = (el) => {
    gl.activeTexture(gl.TEXTURE8);
    const put = () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el);
    if (!dusk) dusk = { texture: texture(put, gl.LINEAR) };
    else {
      gl.bindTexture(gl.TEXTURE_2D, dusk.texture);
      if (dusk.el !== el || dusk.time !== el.currentTime) put();
    }
    dusk.el = el;
    dusk.time = el.currentTime;
  };
  /** The program for a picture, in use: with the wind in it where there is any. */
  const using = (name, shot) => {
    const there = shot.live && gardens.get(shot.live.key);
    if (!there?.maps) {
      gl.useProgram(programs[name].program);
      return programs[name].at;
    }
    const { program, at } = programs[`${name}Live`];
    gl.useProgram(program);
    PARTS.forEach((k, i) => bind(3 + i, there[k]));
    bind(7, dice);
    const v = widened(shot.view, shot.more);
    gl.uniform1f(at.life, shot.live.life);
    gl.uniform1f(at.time, shot.live.time);
    gl.uniform1f(at.lit, shot.live.lit);
    gl.uniform3fv(at.sun, shot.live.sun);
    gl.uniform3fv(at.axisX, v.slice(0, 3));
    gl.uniform3fv(at.axisY, v.slice(3, 6));
    gl.uniform3fv(at.axisZ, v.slice(6, 9));
    gl.uniform3fv(at.eye, v.slice(9, 12));
    gl.uniform4fv(at.edge, v.slice(12));
    const { hour } = shot.live;
    if (hour) {
      filmed(hour.el);
      const [l, t, r, b] = shot.more;
      const [x, y, w, h] = hour.box;
      gl.uniform4f(at.cut, (r - l) / w, (b - t) / h, (l - x) / w, (t - y) / h);
    }
    gl.uniform1f(at.over, hour ? hour.over : 0);
    return at;
  };
  const setBox = (at, box) => gl.uniform4f(at.box, box.x / W, box.y / H, box.w / W, box.h / H);

  /** One picture as it is. With `spread` it covers the canvas: what lies outside of it is the colour of its edge, or the garden once more. */
  const flat = (shot, t, box, alpha, dim, tone = 0, spread = false) => {
    const at = using('flat', shot);
    bind(0, t.picture);
    setBox(at, box);
    gl.uniform1f(at.alpha, alpha);
    gl.uniform1f(at.dim, dim);
    gl.uniform1f(at.tone, tone);
    gl.uniform1f(at.spread, spread ? 1 : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  /** One picture on its net, seen from another place. */
  const moved = (shot, t, from, box, part, dim, tone = 0) => {
    const { turn, move } = between(widened(shot.view, shot.more), from);
    const whole = grown(box, shot.more);
    const count = net(shot.depth.width, shot.depth.height);
    const at = using('net', shot);
    bind(0, t.picture);
    bind(1, t.depth);
    setBox(at, box);
    gl.uniform1f(at.nearest, shot.nearest);
    gl.uniformMatrix3fv(at.turn, false, turn);
    gl.uniform3fv(at.move, move);
    gl.uniform2f(at.size, whole.w * px, whole.h * px);
    gl.uniform1f(at.part, part);
    gl.uniform1f(at.dim, dim);
    gl.uniform1f(at.tone, tone);
    gl.enable(gl.DEPTH_TEST);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0);
    gl.disable(gl.DEPTH_TEST);
  };

  const lost = (e) => e.preventDefault();
  const back = () => {
    start();
    onLost();
  };
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', back);
  start();

  return {
    blends: true,
    resize: (w, h, scale) => {
      W = w;
      H = h;
      px = scale;
      canvas.width = Math.round(W * px);
      canvas.height = Math.round(H * px);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    clear: () => {
      gl.disable(gl.SCISSOR_TEST);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    },
    put: (earlier, later, part, box, { alpha = 1, dim = 1, tone = 0, clip = null, from = null, spread = false } = {}) => {
      const a = loaded(earlier);
      const b = later && loaded(later);
      if (clip) {
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(Math.round(clip[0] * px), 0, Math.round(clip[1] * px), canvas.height);
      } else gl.disable(gl.SCISSOR_TEST);
      if (from && a.depth) {
        keep();
        bind(2, a.picture); // not the one that is drawn on
        gl.bindFramebuffer(gl.FRAMEBUFFER, kept.frame);
        flat({}, a, grown(box, earlier.more), 0.004, 1 / 0.004); // hardly to be trusted, but better than nothing at the edges
        moved(earlier, a, from, box, -1, 1);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        bind(2, kept.texture);
        gl.useProgram(programs.copy.program);
        setBox(programs.copy.at, grown(box, earlier.more));
        gl.uniform1f(programs.copy.at.dim, dim);
        gl.uniform1f(programs.copy.at.tone, tone);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (b?.depth) moved(later, b, from, box, part, dim, tone);
      } else {
        gl.enable(gl.BLEND);
        flat(earlier, a, grown(box, earlier.more), alpha, dim, tone, spread);
        gl.disable(gl.BLEND);
      }
      while (textures.size > KEPT) drop(textures.keys().next().value);
    },
    breathes,
    /** The plan's surroundings with this key are not needed any longer. */
    scrap: (key) => gardens.has(key) && scrap(key),
    forget: () => [...textures.keys()].forEach(drop),
    close: () => {
      [...gardens.keys()].forEach(scrap);
      if (dice) gl.deleteTexture(dice);
      if (dusk) gl.deleteTexture(dusk.texture);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', back);
      [...textures.keys()].forEach(drop);
      forgetKept();
    }
  };
}

/** Without WebGL: the pictures one after another. */
function withCanvas(g, canvas) {
  return {
    blends: false,
    resize: (w, h, px) => {
      canvas.width = Math.round(w * px);
      canvas.height = Math.round(h * px);
      g.setTransform(px, 0, 0, px, 0, 0);
      g.imageSmoothingQuality = 'high';
    },
    clear: () => g.clearRect(0, 0, canvas.width, canvas.height),
    put: ({ picture, more }, _later, _part, frame, { alpha = 1, dim = 1, tone = 0, clip = null, spread = false } = {}) => {
      const box = grown(frame, more);
      g.save();
      g.globalAlpha = alpha;
      if (clip) {
        g.beginPath();
        g.rect(clip[0], 0, clip[1], canvas.height);
        g.clip();
      }
      if (spread) {
        // the rows and columns at its edges, drawn out to the canvas's
        const { a: scale } = g.getTransform();
        const [w, h] = [canvas.width / scale, canvas.height / scale];
        const across = [[0, 1, 0, box.x], [0, picture.width, box.x, box.w], [picture.width - 1, 1, box.x + box.w, w - box.x - box.w]];
        const down = [[0, 1, 0, box.y], [0, picture.height, box.y, box.h], [picture.height - 1, 1, box.y + box.h, h - box.y - box.h]];
        for (const [sx, sw, dx, dw] of across) for (const [sy, sh, dy, dh] of down) if (dw > 0 && dh > 0) g.drawImage(picture, sx, sy, sw, sh, dx, dy, dw + 0.5, dh + 0.5);
      } else g.drawImage(picture, box.x, box.y, box.w, box.h);
      if (dim < 1) {
        const v = Math.round(tone * 255);
        g.fillStyle = `rgba(${v}, ${v}, ${v}, ${1 - dim})`;
        g.fillRect(box.x, box.y, box.w, box.h);
      }
      g.restore();
    },
    breathes: () => false,
    scrap: () => {},
    forget: () => {},
    close: () => {}
  };
}
