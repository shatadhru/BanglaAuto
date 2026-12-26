/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - HeatMatrixCanvas.tsx):
 * ১. Magic UI ও Firecrawl-স্টাইলের আসল 2D Canvas ফ্লিকারিং ডট-ম্যাট্রিক্স।
 * ২. পেজ স্ক্রল করে নিচে গেলে IntersectionObserver অ্যানিমেশন থামিয়ে দেয়,
 *    ফলে ব্যাটারি ও CPU খরচ শূন্যে নেমে আসে।
 * ৩. prefers-reduced-motion চালু থাকলে স্থির ফ্রেম আঁকে (অ্যানিমেট করে না)।
 * ============================================================
 */

"use client";

import { useEffect, useRef } from "react";
import { createMatrixState, igniteAtPoint, stepAndDrawMatrix, type MatrixState } from "@/lib/canvas/heat-matrix-engine";

export function HeatMatrixCanvas() {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!box || !canvas || !ctx) return;

    let state: MatrixState = createMatrixState(canvas, box.clientWidth, box.clientHeight);
    let isVisible = true;
    let frameId: number | null = null;
    let lastTime = performance.now();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const readDark = () => document.documentElement.dataset.theme === "dark";

    // প্রথম ফ্রেম সাথে সাথে আঁকে
    stepAndDrawMatrix(ctx, canvas, state, 0.016, readDark());

    const loop = (now: number) => {
      if (!isVisible || reduceMotion) {
        frameId = null;
        return;
      }
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      stepAndDrawMatrix(ctx, canvas, state, delta, readDark());
      frameId = window.requestAnimationFrame(loop);
    };

    if (!reduceMotion) frameId = window.requestAnimationFrame(loop);

    const resizeObserver = new ResizeObserver(() => {
      state = createMatrixState(canvas, box.clientWidth, box.clientHeight);
      stepAndDrawMatrix(ctx, canvas, state, 0.016, readDark());
    });
    resizeObserver.observe(box);

    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !reduceMotion && frameId === null) {
          lastTime = performance.now();
          frameId = window.requestAnimationFrame(loop);
        }
      },
      { threshold: 0 }
    );
    viewObserver.observe(box);

    const handleMove = (event: PointerEvent) => {
      if (reduceMotion) return;
      const rect = box.getBoundingClientRect();
      igniteAtPoint(state, event.clientX - rect.left, event.clientY - rect.top);
    };
    window.addEventListener("pointermove", handleMove, { passive: true });

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener("pointermove", handleMove);
    };
  }, []);

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      style={{
        maskImage:
          "radial-gradient(ellipse 56% 48% at 50% 34%, transparent 18%, black 88%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 56% 48% at 50% 34%, transparent 18%, black 88%)",
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
