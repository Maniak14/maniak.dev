'use client';

import { useEffect, useRef } from "react";
import { retarget, samplePoints, step, type Glyph, type Pointer } from "./engine";

const FRAME = 1000 / 60;

/** Mot décoratif : le vrai texte doit exister ailleurs dans la page. */
export default function GlyphText({ text, className }: { text: string; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef(text);
  const layoutRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const family = getComputedStyle(canvas).fontFamily;
    let glyphs: Glyph[] = [];
    let pointer: Pointer = null;
    let width = 0, height = 0, size = 10;
    let still = "", moved = "";
    let visible = false, raf = 0, last = 0;

    const readColors = () => {
      const style = getComputedStyle(canvas);
      still = style.getPropertyValue("--glyph");
      moved = style.getPropertyValue("--glyph-moving");
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = `700 ${size}px ${family}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const g of glyphs) {
        ctx.fillStyle = Math.hypot(g.vx, g.vy) > 1.5 ? moved : still;
        ctx.fillText(g.char, g.x, g.y);
      }
    };

    // Pas de temps fixe : même vitesse sur un écran 60 Hz ou 120 Hz.
    const frame = (now: number) => {
      raf = 0;
      let moving = true;
      let steps = Math.min(4, Math.floor((now - last) / FRAME));
      if (steps > 0) last = steps === 4 ? now : last + steps * FRAME;
      while (steps-- > 0) moving = step(glyphs, pointer);
      draw();
      if (moving) wake();
    };

    // Rien ne tourne quand le mot est immobile ou hors de l'écran.
    const wake = () => {
      if (raf || !visible || reduced.matches) return;
      if (performance.now() - last > 100) last = performance.now() - FRAME;
      raf = requestAnimationFrame(frame);
    };

    const layout = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const mask = document.createElement("canvas");
      mask.width = width;
      mask.height = height;
      const m = mask.getContext("2d", { willReadFrequently: true });
      if (!m) return;
      m.font = `800 100px ${family}`;
      const fit = Math.min((width * 0.94) / m.measureText(textRef.current).width, (height * 0.8) / 100);
      m.font = `800 ${fit * 100}px ${family}`;
      m.textAlign = "center";
      m.textBaseline = "middle";
      m.fillText(textRef.current, width / 2, height / 2);

      const gap = Math.max(4, Math.min(8, Math.round(width / 95)));
      size = gap * 1.3;
      const points = samplePoints(m.getImageData(0, 0, width, height).data, width, height, gap);
      glyphs = retarget(glyphs, points, () => [Math.random() * width, Math.random() * height]);
      if (reduced.matches) for (const g of glyphs) { g.x = g.tx; g.y = g.ty; }
      draw();
      wake();
    };
    layoutRef.current = layout;

    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
      wake();
    };
    const onLeave = () => { pointer = null; wake(); };
    const onMotionChange = () => layout();

    readColors();
    let alive = true;
    // La police doit être prête avant de mesurer les lettres.
    document.fonts.load(`800 100px ${family}`).catch(() => {}).finally(() => { if (alive) layout(); });

    const resize = new ResizeObserver(() => {
      if (glyphs.length && (canvas.clientWidth !== width || canvas.clientHeight !== height)) layout();
    });
    resize.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else { cancelAnimationFrame(raf); raf = 0; }
    });
    seen.observe(canvas);
    const theme = new MutationObserver(() => { readColors(); draw(); });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointercancel", onLeave);
    reduced.addEventListener("change", onMotionChange);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      resize.disconnect();
      seen.disconnect();
      theme.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointercancel", onLeave);
      reduced.removeEventListener("change", onMotionChange);
    };
  }, []);

  useEffect(() => {
    if (textRef.current === text) return;
    textRef.current = text;
    layoutRef.current();
  }, [text]);

  return <canvas ref={canvasRef} aria-hidden className={`glyph-text font-mono touch-pan-y ${className ?? ""}`} />;
}
