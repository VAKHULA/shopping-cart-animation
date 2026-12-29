const DURATION_MS = 1000;

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * Flies a copy of `image` to the place and size of `target`.
 *
 * The copy is added next to `target`, at the end of its path. A transform moves it back
 * over `image`, and the animation takes that transform away. This way the browser animates
 * only `transform`, and the copy still lands in the right place if `target` moves meanwhile.
 */
export async function fly(image, target) {
  const start = image.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  const x = centerX(start) - centerX(end);
  const y = centerY(start) - centerY(end);
  const scale = end.width / start.width;

  const copy = image.cloneNode();
  copy.className = 'flying-image';
  target.after(copy);

  const animation = copy.animate(
    [
      { transform: `translate(${x}px, ${y}px) scale(1)` },
      { transform: `translate(0, 0) scale(${scale})` },
    ],
    {
      duration: reducedMotion.matches ? 0 : DURATION_MS,
      easing: 'ease',
      fill: 'forwards',
    },
  );

  await animation.finished;
  copy.remove();
}

function centerX(rect) {
  return rect.left + rect.width / 2;
}

function centerY(rect) {
  return rect.top + rect.height / 2;
}
