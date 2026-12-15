// Shared by the /projects page: the index, the jump rails and the step
// scroller all talk about "stops", one resting scroll position per project.

// Share of each scroll segment a project holds before it starts fading. Kept
// short on /projects: the step scroller does the holding, so the crossfade
// can answer the wheel right away.
export const STEP_HOLD = 0.1;

const GOTO = "projects:goto";
export const INDEX_STOP = "index";

// Ask StepScroll to glide to a project (by slug) or back to the index.
export function goToStop(stop: string) {
  window.dispatchEvent(new CustomEvent<string>(GOTO, { detail: stop }));
}

export function onGoToStop(handler: (stop: string) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<string>).detail);
  window.addEventListener(GOTO, listener);
  return () => window.removeEventListener(GOTO, listener);
}
