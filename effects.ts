import { p, type Point } from "./data";
const pool = Array.from({ length: 220 }, () => ({
  x: 0,
  y: 0,
  a: 0,
  v: 0,
  age: 0,
  max: 0,
  color: "",
}));
let head = 0;
export function burst(o: Point, color: string, count = 10, angle = 0) {
  for (let i = 0; i < Math.ceil((count * (p.quality + 1)) / 3); i++) {
    const smoke = color === "smoke",
      rubber = color === "tyre";
    Object.assign(pool[head++ % pool.length], {
      x: o.x,
      y: o.y,
      a: rubber ? angle : Math.random() * 6.28,
      v: rubber ? 0 : (smoke ? 25 : 205) * Math.random(),
      age: 0,
      max: rubber ? 3 : smoke ? 0.7 : 0.15 + Math.random() * 0.23,
      color,
    });
  }
}
export function particles(
  c: CanvasRenderingContext2D,
  dt: number,
  ground: boolean,
) {
  for (const f of pool) {
    if (f.age >= f.max || (f.color === "tyre") !== ground) continue;
    f.age += dt;
    const smoke = f.color === "smoke";
    c.save();
    c.globalAlpha = Math.max(0, 1 - f.age / f.max) * (smoke ? 0.27 : 1);
    c.translate(
      f.x + Math.cos(f.a) * f.v * f.age,
      f.y + Math.sin(f.a) * f.v * f.age - (smoke ? f.age * 42 : 0),
    );
    c.rotate(f.a);
    if (ground) {
      c.fillStyle = "#07092190";
      for (const y of [-15, 12]) c.fillRect(-32, y, 18, 4);
    } else if (smoke) {
      c.fillStyle = "#b8beda";
      c.beginPath();
      c.arc(0, 0, 6 + f.age * 15, 0, 7);
      c.fill();
    } else {
      c.fillStyle = f.color;
      c.fillRect(0, 0, 10, 3);
    }
    c.restore();
  }
}
