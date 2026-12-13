import { p, dist, gangs, names, zones, type Point } from "./data";
export const guilds = gangs.slice(0, 8);
export const banner = () => ["◆", "★", "♛", "⚡"][p.emblem];
export const owner = (i: number) =>
  p.control[i] >= 100 ? p.team || "Вы" : guilds[p.owners[i]];
export const partner = { x: 0, y: 0 };
export function recruit(i: number) {
  if (p.members[i] || p.money < 400 + i * 160) return;
  p.members[i] = 1;
  p.money -= 400 + i * 160;
  p.loyal[i] = 35;
}
export function work() {
  for (let i = 0; i < 8; i++) {
    if (!p.members[i]) continue;
    p.loyal[i] = Math.min(100, p.loyal[i] + (i === p.escort ? 9 : 4));
    if (p.tasks[i] === 1) p.money += 50 + i * 15 + 30 * p.members[i];
    if (p.tasks[i] === 2)
      p.control[p.home] = Math.min(100, p.control[p.home] + p.members[i]);
  }
}
export function politics() {
  const z = Math.floor(Math.random() * 12);
  if (p.control[z] >= 100 || guilds[p.owners[z]] === p.side) return;
  const rival = (p.owners[z] + 1 + Math.floor(Math.random() * 7)) % 8;
  p.owners[z] = rival;
  p.control[z] = Math.max(0, p.control[z] - 2);
  p.news = names[rival] + " • " + guilds[rival] + " заняли " + zones[z];
}
export function assist(
  dt: number,
  targets: (Point & { hp: number })[],
  fx: (o: Point) => void,
) {
  const i = p.escort;
  if (i < 0 || !p.members[i]) return;
  if (dist(p, partner) > 300) Object.assign(partner, { x: p.x - 30, y: p.y });
  partner.x += (p.x - 38 - partner.x) * dt * 6;
  partner.y += (p.y + 32 - partner.y) * dt * 6;
  if (Math.floor((p.clock - dt) * 1.5) === Math.floor(p.clock * 1.5)) return;
  const target = targets.find((m) => dist(m, partner) < 280);
  if (target) {
    target.hp -=
      8 + i + p.members[i] * 4 + p.gear[i] * 5 + Math.floor(p.loyal[i] / 12);
    fx(target);
  }
}
