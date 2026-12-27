// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { canStartPull } from './pullStart';

function setup() {
  const root = document.createElement('div');
  root.innerHTML = '<div id="scroller" style="overflow-y:auto"><svg><path id="line"></path></svg></div>';
  document.body.replaceChildren(root);
  return { root, scroller: root.querySelector('#scroller')!, line: root.querySelector('#line')! };
}

describe('canStartPull', () => {
  it('একদম ওপরে থাকলে শুরু হয়', () => {
    const { root, line } = setup();
    expect(canStartPull(line, root)).toBe(true);
  });
  it('নিচে স্ক্রল করা অবস্থায় SVG (চার্ট) ছুঁলে শুরু হয় না', () => {
    const { root, scroller, line } = setup();
    Object.defineProperty(scroller, 'scrollTop', { value: 300 });
    expect(canStartPull(line, root)).toBe(false);
  });
});
