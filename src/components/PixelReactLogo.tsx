/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';

// A React-style atom drawn on a coarse pixel grid and animated like a sprite:
// each frame the three orbits step around by a few degrees and the grid is
// re-rasterised, so it stays crisp and blocky instead of smoothly rotating.

const GRID = 26;
const FRAMES = 12;
const FRAME_MS = 140;
const ORBIT_A = 0.92; // orbit half-width (in -1..1 space)
const ORBIT_B = 0.34; // orbit half-height
const RING = 0.04; // distance from the orbit line that still counts as "on" it
const CORE_R = 0.13;
const SUB = 4; // 4x4 samples per pixel
const NEED = 5; // samples that must hit for a pixel to light up

type Cell = { x: number; y: number; core: boolean };

function rasterise(frame: number): Cell[] {
  const base = (frame / FRAMES) * (Math.PI / 3); // one 60° step loops seamlessly
  const offs = Array.from({ length: SUB }, (_, i) => (i + 0.5) / SUB - 0.5);
  const cells: Cell[] = [];
  for (let gy = 0; gy < GRID; gy++) {
    for (let gx = 0; gx < GRID; gx++) {
      let ringHits = 0;
      let coreHits = 0;
      for (const sy of offs) {
        for (const sx of offs) {
          const px = ((gx + 0.5 + sx) / GRID) * 2 - 1;
          const py = ((gy + 0.5 + sy) / GRID) * 2 - 1;
          if (Math.hypot(px, py) < CORE_R) {
            coreHits++;
            continue;
          }
          for (let k = 0; k < 3; k++) {
            const t = -(base + (k * Math.PI) / 3);
            const rx = px * Math.cos(t) - py * Math.sin(t);
            const ry = px * Math.sin(t) + py * Math.cos(t);
            // Approximate distance to the ellipse, so every orbit is evenly thick
            const f = (rx / ORBIT_A) ** 2 + (ry / ORBIT_B) ** 2 - 1;
            const g = Math.hypot((2 * rx) / ORBIT_A ** 2, (2 * ry) / ORBIT_B ** 2);
            if (Math.abs(f) / g < RING) {
              ringHits++;
              break;
            }
          }
        }
      }
      if (coreHits >= NEED) cells.push({ x: gx, y: gy, core: true });
      else if (ringHits >= NEED) cells.push({ x: gx, y: gy, core: false });
    }
  }
  return cells;
}

export default function PixelReactLogo() {
  const frames = useMemo(() => Array.from({ length: FRAMES }, (_, i) => rasterise(i)), []);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    // Respect users who ask for less motion: show a still frame.
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % FRAMES), FRAME_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <svg
      viewBox={`0 0 ${GRID} ${GRID}`}
      className="w-full h-full"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect width={GRID} height={GRID} fill="#20232a" />
      {frames[frame].map((c) => (
        <rect
          key={`${c.x}-${c.y}`}
          x={c.x}
          y={c.y}
          width={1}
          height={1}
          fill={c.core ? '#a5f0ff' : '#61dafb'}
        />
      ))}
    </svg>
  );
}
