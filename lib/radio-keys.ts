import type { KeyboardEvent } from "react";

// Keyboard behaviour for a role="radiogroup": one tab stop, arrows (and Home/End) move and select.
export const onRadioKeyDown = (event: KeyboardEvent<HTMLElement>) => {
  const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
  const backward = event.key === "ArrowLeft" || event.key === "ArrowUp";
  const home = event.key === "Home";
  const end = event.key === "End";
  if (!forward && !backward && !home && !end) return;
  const radios = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("[role='radio']:not(:disabled)"));
  const index = radios.indexOf(document.activeElement as HTMLButtonElement);
  if (index === -1) return;
  event.preventDefault();
  const target = home ? 0 : end ? radios.length - 1 : (index + (forward ? 1 : -1) + radios.length) % radios.length;
  radios[target].focus();
  radios[target].click();
};
