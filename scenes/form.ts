import { BufferGeometry, Float32BufferAttribute, Vector3 } from "three";
const { sin, cos, PI } = Math;
function knot(t: number) {
  return new Vector3(
    sin(t) + 2 * sin(2 * t),
    cos(t) - 2 * cos(2 * t),
    -1.25 * sin(3 * t),
  );
}
export function sculpture() {
  const positions: number[] = [],
    uv: number[] = [],
    index: number[] = [],
    N = 432,
    M = 96;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * PI * 2,
      c = knot(t),
      d = knot(t + 0.001)
        .sub(knot(t - 0.001))
        .normalize();
    const a = new Vector3(-d.y, d.x, 0).normalize(),
      b = d.clone().cross(a);
    for (let j = 0; j <= M; j++) {
      const u = (j / M) * PI * 2,
        w = u + t * 2 + 0.6 * sin(3 * t),
        r = 0.88 + 0.11 * cos(3 * u + 0.6) + 0.06 * sin(5 * t);
      const p = c
        .clone()
        .addScaledVector(a, r * cos(w))
        .addScaledVector(b, r * sin(w));
      positions.push(p.x, p.y, p.z);
      uv.push(i / N, j / M);
      const k = i * (M + 1) + j;
      if (i < N && j < M)
        index.push(k, k + 1, k + M + 1, k + 1, k + M + 2, k + M + 1);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  g.center();
  return g;
}
