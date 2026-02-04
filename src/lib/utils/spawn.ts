// src/lib/utils/spawn.ts
export function generateSpawnPositions(count: number, radiusX = 6, radiusY = 3, radiusZ = 5) {
  const out: [number, number, number][] = [];
  let attempts = 0;
  while (out.length < count && attempts < count * 20) {
    attempts++;
    const angle = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * radiusX * (0.5 + Math.random() * 0.8);
    const x = Math.cos(angle) * r;
    const y = (Math.random() - 0.5) * radiusY;
    const z = Math.sin(angle) * r * (0.6 + Math.random() * 0.8);

    // rejection sampling: avoid too close
    const minDist = 0.9;
    let ok = true;
    for (const p of out) {
      const dx = p[0] - x;
      const dy = p[1] - y;
      const dz = p[2] - z;
      if (dx * dx + dy * dy + dz * dz < minDist * minDist) {
        ok = false;
        break;
      }
    }
    if (ok) out.push([x, y, z]);
  }
  // if not enough positions (rare), fill loosely
  while (out.length < count) {
    out.push([
      (Math.random() - 0.5) * radiusX * 1.2,
      (Math.random() - 0.5) * radiusY,
      (Math.random() - 0.5) * radiusZ * 1.2,
    ]);
  }
  return out;
}
