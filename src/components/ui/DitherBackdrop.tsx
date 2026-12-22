import { useEffect, useRef } from 'react';

const LEVELS = [0.16, 0.28, 0.42, 0.58];

const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36,
  14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55,
  23, 61, 29, 53, 21,
].map((value) => (value + 0.5) / 64);

function makeNoise(scale: number, seed: number) {
  let state = seed;
  const table = Float32Array.from(
    { length: 4096 },
    () => (state = (1664525 * state + 0x3c6ef35f) >>> 0) / 0x100000000,
  );
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const sample = (x: number, y: number) =>
    table[(((y % 64) + 64) % 64) * 64 + (((x % 64) + 64) % 64)];

  return (x: number, y: number) => {
    const nx = x / scale;
    const ny = y / scale;
    const ix = Math.floor(nx);
    const iy = Math.floor(ny);
    const fx = smooth(nx - ix);
    const fy = smooth(ny - iy);
    const top = sample(ix, iy) + (sample(ix + 1, iy) - sample(ix, iy)) * fx;
    const bottom =
      sample(ix, iy + 1) + (sample(ix + 1, iy + 1) - sample(ix, iy + 1)) * fx;
    return top + (bottom - top) * fy;
  };
}

export function DitherBackdrop({ seed = 7 }: { seed?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const parent = canvas.parentElement;
    if (!ctx || !parent) return;

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const noiseA = makeNoise(140, seed);
    const noiseB = makeNoise(60, seed + 1);
    const noiseC = makeNoise(26, seed + 2);
    const noiseD = makeNoise(110, seed + 3);
    const noiseE = makeNoise(70, seed + 4);

    let w = 0;
    let h = 0;
    let fieldW = 0;
    let fieldH = 0;
    let imageData: ImageData | null = null;
    let pixels: Uint32Array | null = null;
    let field = new Float32Array(0);

    const resize = () => {
      w = Math.ceil(parent.clientWidth / 2);
      h = Math.ceil(parent.clientHeight / 2);
      canvas.width = 2 * w;
      canvas.height = 2 * h;
      canvas.style.width = `${canvas.width}px`;
      canvas.style.height = `${canvas.height}px`;
      imageData = ctx.createImageData(canvas.width, canvas.height);
      pixels = new Uint32Array(imageData.data.buffer);
      fieldW = Math.ceil(w / 4) + 2;
      fieldH = Math.ceil(h / 4) + 2;
      field = new Float32Array(fieldW * fieldH);
    };

    const render = (time: number) => {
      if (!imageData || !pixels) return;
      const isDark = document.documentElement.classList.contains('dark');
      const [r, g, b] = isDark ? [255, 255, 255] : [24, 24, 27];
      const contrast = isDark ? 1 : 1.7;
      const palette = LEVELS.map(
        (level) =>
          ((Math.round(255 * Math.min(1, level * contrast)) << 24) |
            (b << 16) |
            (g << 8) |
            r) >>>
          0,
      );

      const phase = 0.17 * time * Math.PI * 2;
      const shift = 2 * time;

      for (let y = 0; y < fieldH; y++) {
        for (let x = 0; x < fieldW; x++) {
          const px = 4 * x * 2;
          const py = 4 * y * 2;
          const sx = px + (noiseD(px + shift, py) - 0.5) * 120;
          const sy = py + (noiseE(py + 500, px - shift) - 0.5) * 120;
          const wave =
            (0.5 +
              0.5 *
                Math.cos(
                  (0.6 * noiseA(sx, sy) +
                    0.3 * noiseB(sx, sy) +
                    0.1 * noiseC(sx, sy)) *
                    Math.PI *
                    12 -
                    phase,
                )) **
            1.5;
          const mask = Math.min(
            1,
            Math.max(0, (noiseC(px, py + shift) - 0.3) * 2.2),
          );
          field[y * fieldW + x] = wave * (0.1 + 0.8 * mask);
        }
      }

      pixels.fill(0);
      const W = canvas.width;

      for (let y = 0; y < h; y++) {
        const fy = y / 4;
        const iy = Math.floor(fy);
        const ty = fy - iy;
        for (let x = 0; x < w; x++) {
          const fx = x / 4;
          const ix = Math.floor(fx);
          const tx = fx - ix;
          const base = iy * fieldW + ix;
          const top =
            field[base] + (field[base + 1] - field[base]) * tx;
          const bottom =
            field[base + fieldW] +
            (field[base + fieldW + 1] - field[base + fieldW]) * tx;
          const value = top + (bottom - top) * ty;
          if (value > BAYER[(y & 7) * 8 + (x & 7)]) {
            const color =
              palette[
                Math.min(LEVELS.length - 1, Math.floor(value * LEVELS.length))
              ];
            pixels[2 * y * W + 2 * x] = color;
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);
    };

    resize();
    const start = performance.now();
    render(0);

    let raf = 0;
    let last = 0;

    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      if (time - last < 50) return;
      last = time;
      render((time - start) / 1000);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const intersection = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!reduced && !raf) raf = requestAnimationFrame(loop);
      } else {
        stop();
      }
    });
    intersection.observe(canvas);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      render((performance.now() - start) / 1000);
    });
    resizeObserver.observe(parent);

    const mutationObserver = new MutationObserver(() => {
      render((performance.now() - start) / 1000);
    });
    mutationObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      stop();
      intersection.disconnect();
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [seed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute top-0 left-0"
      style={{ imageRendering: 'pixelated' }}
    />
  );
}
