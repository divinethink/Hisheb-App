/** pull-to-refresh শুরু করা যাবে কি: ছোঁয়ার জায়গা থেকে root পর্যন্ত কোনো ওভারলে বা নিচে-স্ক্রল করা অংশ না থাকলে। */
export function canStartPull(target: EventTarget | null, root: HTMLElement): boolean {
  // Element (HTMLElement নয়): চার্ট/আইকনের SVG-তে ছোঁয়া লাগলেও ওপরের স্ক্রল-অবস্থা দেখতে হবে
  let el = target instanceof Element ? target : null;
  while (el && el !== root) {
    const cs = getComputedStyle(el);
    if (cs.position === 'fixed') return false; // ওভারলে/ফুল-স্ক্রিন পেজ/শিট
    if ((cs.overflowY === 'auto' || cs.overflowY === 'scroll') && el.scrollTop > 0) return false;
    el = el.parentElement;
  }
  return true;
}
