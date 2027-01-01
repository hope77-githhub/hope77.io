/** Answers once the page has been painted: what was set moving just before goes on while the page then stands still. Behind another page nothing is painted, and it does not wait. */
export const painted = () =>
  new Promise((done) => {
    const late = setTimeout(done, 120);
    requestAnimationFrame(() => {
      clearTimeout(late);
      setTimeout(done);
    });
  });

/**
 * Long work, done in pieces. `await breath()` gives the page a turn when its last one is more than `ms` ago, so that the
 * loading bar goes on and nothing stands still for long. A page that lies behind another one is not slowed down by it.
 */
export function breather(ms = 30) {
  const { port1, port2 } = new MessageChannel();
  let last = performance.now();
  let go = null;
  port1.onmessage = () => {
    last = performance.now();
    go?.();
  };
  return () => {
    if (performance.now() - last < ms) return Promise.resolve();
    return new Promise((next) => {
      go = next;
      port2.postMessage(0);
    });
  };
}
