// Input: keyboard play plus mouse clicks on the tiles and buttons.
// Digits 1-8 pick tiles, Enter fuses the picked pair, Esc clears a pick,
// R starts a new game, M toggles sound.

export function makeInput() {
  const listeners = [];
  function on(target, type, fn, options) {
    target.addEventListener(type, fn, options);
    listeners.push([target, type, fn, options]);
  }

  on(window, 'keydown', (event) => {
    if (event.repeat) return;
    const digit = /^Digit([1-8])$/.exec(event.code);
    if (digit) {
      window.dispatchEvent(new CustomEvent('alchemy:pick', { detail: Number(digit[1]) - 1 }));
      return;
    }
    if (event.code === 'Enter') window.dispatchEvent(new CustomEvent('alchemy:fuse'));
    if (event.code === 'Escape') window.dispatchEvent(new CustomEvent('alchemy:clear'));
    if (event.code === 'KeyR') window.dispatchEvent(new CustomEvent('alchemy:restart'));
    if (event.code === 'KeyM') window.dispatchEvent(new CustomEvent('alchemy:mute'));
  });

  return {
    destroy() {
      for (const [target, type, fn, options] of listeners) target.removeEventListener(type, fn, options);
    },
  };
}
