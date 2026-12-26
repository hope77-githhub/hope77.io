// The rendered pictures of the home page. Each set is one file: a length (4 bytes), a JSON list of
// what is in it, then the WebP pictures one after another, in the order they are needed. A picture may be
// led by a small one that says how near everything in it is (`lead` says how many bytes that takes). The scroll
// pictures come coarse to fine (first, last, middle, quarters ...), so an unfinished download already
// covers the whole movement.

/**
 * Downloads a set and hands over each picture as soon as it is complete.
 * @param {string} url
 * @param {(item: object, blob: Blob, lead: Blob|null) => (boolean|void)} onItem   return false to stop the download there
 * @param {AbortSignal} [signal]
 * @param {(items: object[]) => void} [onList]   gets the list itself, ahead of the first picture
 */
export async function readPack(url, onItem, signal, onList) {
  const res = await fetch(url, { signal });
  if (!res.ok || !res.body) throw new Error(`${url}: ${res.status}`);
  const reader = res.body.getReader();
  let buf = new Uint8Array(1 << 16);
  let have = 0;
  let items = null;
  let next = 0;
  let at = 0;
  const grow = (size) => {
    if (size <= buf.length) return;
    const more = new Uint8Array(size);
    more.set(buf.subarray(0, have));
    buf = more;
  };
  for (;;) {
    const { done, value } = await reader.read();
    if (value) {
      grow(items ? have + value.length : Math.max(have + value.length, buf.length));
      buf.set(value, have);
      have += value.length;
    }
    if (!items && have >= 4) {
      const head = new DataView(buf.buffer).getUint32(0, true);
      if (have >= 4 + head) {
        items = JSON.parse(new TextDecoder().decode(buf.subarray(4, 4 + head)));
        onList?.(items);
        at = 4 + head;
        grow(at + items.reduce((sum, i) => sum + i.size, 0));
      }
    }
    while (items && next < items.length && have >= at + items[next].size) {
      const item = items[next];
      const lead = item.lead || 0;
      const blob = new Blob([buf.subarray(at + lead, at + item.size)], { type: 'image/webp' });
      const before = lead ? new Blob([buf.subarray(at, at + lead)], { type: 'image/webp' }) : null;
      at += item.size;
      next += 1;
      if (onItem(item, blob, before) === false) {
        reader.cancel().catch(() => {});
        return;
      }
    }
    if (done) break;
  }
  if (!items || next < items.length) throw new Error(`${url}: incomplete`);
}

const shut = ({ picture, depth }) => {
  picture.close();
  depth?.close();
};

/**
 * A movement in pictures, scrubbed by the reader. Decoded pictures are large, so only the ones around the
 * current place are kept, plus every `key`-th one, so that a fast scroll always finds one near.
 */
export class Strip {
  constructor(count, { around, key, always = [], reach = Infinity }) {
    this.key = key;
    this.count = count;
    this.around = around;
    this.always = new Set(always); // pictures that stay decoded while the reader is within `reach` of them
    this.reach = reach;
    this.only = null; // put by: the one picture that is kept decoded meanwhile
    this.blobs = new Array(count);
    this.bitmaps = new Map(); // number -> { picture, depth }
    this.busy = new Set();
    this.at = 0;
    this.dir = 1;
    this.closed = false;
    this.onPicture = null;
    this.onIdle = null; // nothing is left to decode for now
  }

  add(index, blob, lead = null) {
    this.blobs[index] = [blob, lead];
    this.fill();
  }

  /** The reader is at picture i. */
  seek(i) {
    if (i === this.at) return;
    this.dir = i > this.at ? 1 : -1;
    this.at = i;
    this.fill();
  }

  /** Puts the movement by, ready to be taken up again from picture i, or takes it up (null). */
  putBy(i) {
    this.only = i;
    if (i != null) this.at = i;
    this.fill();
  }

  kept(i) {
    if (this.only != null) return i === this.only;
    const ahead = (i - this.at) * this.dir;
    return i % this.key === 0 || i === this.count - 1 || (this.always.has(i) && Math.abs(i - this.at) <= this.reach) || (ahead <= this.around && ahead >= -Math.ceil(this.around / 2));
  }

  fill() {
    if (this.closed) return;
    for (const [i, shot] of this.bitmaps) {
      if (!this.kept(i)) {
        shut(shot);
        this.bitmaps.delete(i);
      }
    }
    while (this.busy.size < 4) {
      let best = -1;
      let far = Infinity;
      for (let i = 0; i < this.count; i++) {
        if (!this.blobs[i] || this.bitmaps.has(i) || this.busy.has(i) || !this.kept(i)) continue;
        const d = Math.abs(i - this.at) - ((i - this.at) * this.dir > 0 ? 0.5 : 0);
        if (d < far) {
          far = d;
          best = i;
        }
      }
      if (best < 0) return;
      this.decode(best);
    }
  }

  decode(i) {
    this.busy.add(i);
    const [blob, lead] = this.blobs[i];
    // the distances are numbers, not colours: they are taken as they are
    Promise.all([createImageBitmap(blob), lead && createImageBitmap(lead, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })])
      .then(([picture, depth]) => {
        const shot = { picture, depth };
        if (this.closed || !this.kept(i)) shut(shot);
        else {
          this.bitmaps.set(i, shot);
          this.onPicture?.(i);
        }
      })
      .catch(() => {
        this.blobs[i] = undefined; // a broken picture is left out
      })
      .finally(() => {
        this.busy.delete(i);
        this.fill();
        if (!this.busy.size && !this.closed) this.onIdle?.();
      });
  }

  /** The decoded pictures on either side of a place between two: the last before (or at) it, the first after (or at) it. */
  beside(f) {
    let a = -1;
    let b = Infinity;
    for (const k of this.bitmaps.keys()) {
      if (k <= f && k > a) a = k;
      if (k >= f && k < b) b = k;
    }
    return [a < 0 ? null : a, b === Infinity ? null : b];
  }

  close() {
    this.closed = true;
    this.bitmaps.forEach(shut);
    this.bitmaps.clear();
  }
}
