/** Moteur de l'effet : un mot dessiné avec de petits caractères poussés par le pointeur. */

export type Glyph = {
  x: number; y: number;   // position actuelle
  tx: number; ty: number; // place dans le mot
  vx: number; vy: number;
  char: string;
};

export type Pointer = { x: number; y: number } | null;

const CHARS = "01{}<>/$#;=";
const RADIUS = 85;
const PUSH = 4;
const SPRING = 0.035;
const FRICTION = 0.86;

/** Points d'une grille qui tombent dans les lettres (alpha : 4e octet de chaque pixel). */
export function samplePoints(rgba: ArrayLike<number>, width: number, height: number, step: number) {
  const points: [number, number][] = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      if (rgba[(y * width + x) * 4 + 3] > 120) points.push([x, y]);
    }
  }
  return points;
}

/**
 * Donne une nouvelle place à chaque caractère. Ceux qui existent déjà sont réutilisés,
 * ce qui transforme un mot en un autre au lieu de l'effacer.
 */
export function retarget(glyphs: Glyph[], points: [number, number][], spawn: () => [number, number]): Glyph[] {
  return points.map(([tx, ty], i) => {
    // Réparti sur tout l'ancien mot : aucune zone n'est abandonnée d'un bloc.
    const old = glyphs[Math.floor((i * glyphs.length) / points.length)];
    const [x, y] = old ? [old.x, old.y] : spawn();
    return { x, y, tx, ty, vx: 0, vy: 0, char: old?.char ?? CHARS[Math.floor(Math.random() * CHARS.length)] };
  });
}

/** Avance d'un pas de 1/60 s. Renvoie false quand tout est immobile. */
export function step(glyphs: Glyph[], pointer: Pointer): boolean {
  let moving = false;
  for (const g of glyphs) {
    if (pointer) {
      const dx = g.x - pointer.x;
      const dy = g.y - pointer.y;
      const distance = Math.hypot(dx, dy) || 1;
      if (distance < RADIUS) {
        const force = ((RADIUS - distance) / RADIUS) * PUSH;
        g.vx += (dx / distance) * force;
        g.vy += (dy / distance) * force;
      }
    }
    g.vx = (g.vx + (g.tx - g.x) * SPRING) * FRICTION;
    g.vy = (g.vy + (g.ty - g.y) * SPRING) * FRICTION;
    g.x += g.vx;
    g.y += g.vy;
    if (Math.abs(g.vx) + Math.abs(g.vy) > 0.02 || Math.abs(g.tx - g.x) + Math.abs(g.ty - g.y) > 0.1) moving = true;
  }
  return moving;
}
