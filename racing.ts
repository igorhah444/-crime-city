import { p, hour, dist, type Point } from "./data";
export const series = [
  "Спринт",
  "Кольцо",
  "Дрифт",
  "На время",
  "Полночь",
  "Кубок района",
  "Элита",
];
export const lengths = [2, 4, 4, 3, 6, 8, 8];
export const limits = [12, 19, 32, 9, 22, 28, 21];
export const payout = (i: number, z: number) => 600 + i * 290 + z * 145;
export const locked = (i: number, z = p.zone) =>
  i === 4 && hour() >= 6 && hour() < 20
    ? "Ночью"
    : i === 5 && p.control[z] < 25
      ? "25%"
      : i === 6 && p.medals < 5
        ? "5 побед"
        : "";
export function grid(n: number, z = p.zone): Point {
  return {
    x: (z % 3) * 1440 + 480 + [0, 1, 1, 0][n % 4] * 480,
    y: Math.floor(z / 3) * 1440 + 480 + [0, 0, 1, 1][n % 4] * 480,
  };
}
export function rivals() {
  const i = p.race;
  if (i < 0 || i === 2 || i === 3) return [];
  return [0, 1].map((id) => {
    const d = Math.min(
      lengths[i],
      (p.raceTime * (147 + 13 * i + (id === 1 ? 10 : 0)) +
        (id === 1 ? 50 : -35) * Math.sin(p.raceTime * 1.6)) /
        480,
    );
    const n = Math.floor(d),
      a = grid(n),
      b = grid(n + 1),
      t = d - n;
    return {
      x: a.x + t * (b.x - a.x) + (id ? 28 : -28),
      y: a.y + t * (b.y - a.y) + (id ? 28 : -28),
      a: (n * Math.PI) / 2,
      d,
    };
  });
}
export function raceTick(dt: number, slide: number) {
  const i = p.race;
  if (p.step === 0) {
    if (dist(p, p.target) < 65 && p.drive) {
      p.step = 1;
      p.target = grid(1);
    }
    return;
  }
  p.raceTime += dt;
  p.slide += slide;
  if (p.raceTime > limits[i] || rivals().some((r) => r.d >= lengths[i]))
    return false;
  if (dist(p, p.target) > 72 || !p.drive) return;
  if (p.step === lengths[i]) {
    if (i === 2 && p.slide < 160) return false;
    const idx = p.zone * 7 + i,
      ms = Math.round(p.raceTime * 1000);
    p.records[idx] = Math.min(p.records[idx] || ms, ms);
    p.medals++;
    if (i === 6 && !p.cars.includes(59)) p.cars.push(59);
    return true;
  }
  p.target = grid(++p.step);
}
