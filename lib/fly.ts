// A small thumbnail flies from where the item was added to the bag icon in the nav.
// Web Animations API only; skipped for reduced motion or when there is no bag to fly to.

const inViewport = (rect: DOMRect) =>
  rect.bottom > 0 && rect.right > 0 && rect.top < window.innerHeight && rect.left < window.innerWidth;

export const flyToBag = (source: Element | null, imageUrl?: string) => {
  if (typeof window === "undefined" || !source) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const target = document.querySelector("[data-bag-target]");
  if (!target) return;

  const from = source.getBoundingClientRect();
  const start = from;
  const to = target.getBoundingClientRect();
  if (!inViewport(start)) return;

  const size = 68;
  const x0 = start.left + start.width / 2 - size / 2;
  const y0 = start.top + start.height / 2 - size / 2;
  const dx = to.left + to.width / 2 - size / 2 - x0;
  const dy = to.top + to.height / 2 - size / 2 - y0;

  const chip = document.createElement("div");
  chip.setAttribute("aria-hidden", "true");
  chip.style.cssText = [
    "position:fixed",
    `left:${x0}px`,
    `top:${y0}px`,
    `width:${size}px`,
    `height:${size}px`,
    "z-index:95",
    "pointer-events:none",
    "border-radius:14px",
    "border:1px solid var(--line)",
    "background:var(--raised) center/cover no-repeat",
    "box-shadow:0 16px 36px -12px rgb(0 0 0 / .55)",
    "will-change:transform,opacity",
  ].join(";");
  if (imageUrl) chip.style.backgroundImage = `url(${JSON.stringify(imageUrl)})`;
  document.body.appendChild(chip);

  const animation = chip.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 70}px) scale(0.78)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.2)`, opacity: 0.25 },
    ],
    { duration: 850, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
  );
  animation.onfinish = () => chip.remove();
  animation.oncancel = () => chip.remove();
};
