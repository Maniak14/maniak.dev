import { expect, test } from "bun:test";
import { retarget, samplePoints, step } from "./engine";

const word: [number, number][] = [[10, 10], [50, 10], [90, 10]];
const settle = (glyphs: ReturnType<typeof retarget>, pointer: { x: number; y: number } | null, max = 1000) => {
  let n = 0;
  while (step(glyphs, pointer) && ++n < max);
  return n;
};

test("ne garde que les points opaques", () => {
  const rgba = new Uint8ClampedArray(4 * 4);
  rgba[3] = 255; // pixel (0,0) opaque
  expect(samplePoints(rgba, 2, 2, 1)).toEqual([[0, 0]]);
});

test("les caractères rejoignent leur place puis la boucle s'arrête", () => {
  const glyphs = retarget([], word, () => [300, 300]);
  expect(settle(glyphs, null)).toBeLessThan(1000);
  for (const g of glyphs) expect(Math.hypot(g.x - g.tx, g.y - g.ty)).toBeLessThan(0.2);
});

test("le pointeur repousse, puis tout revient", () => {
  const glyphs = retarget([], word, () => [10, 10]);
  settle(glyphs, null);
  for (let i = 0; i < 30; i++) step(glyphs, { x: 52, y: 10 });
  expect(Math.hypot(glyphs[1].x - 50, glyphs[1].y - 10)).toBeGreaterThan(15);
  expect(settle(glyphs, null)).toBeLessThan(1000);
});

test("changer de mot réutilise les caractères, avec plus ou moins de points", () => {
  const glyphs = retarget([], word, () => [0, 0]);
  settle(glyphs, null);
  const more = retarget(glyphs, [...word, [130, 10], [170, 10]], () => [999, 999]);
  expect(more).toHaveLength(5);
  expect(more.every((g) => g.x < 200)).toBe(true);
  expect(retarget(glyphs, [[0, 0]], () => [999, 999])).toHaveLength(1);
});
