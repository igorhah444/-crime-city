import { p, clamp, dist, parkBlock } from "./data";
export const venues = [
  "Квартира",
  "Маркет",
  "Арсенал",
  "Автосалон",
  "Гараж",
  "Клуб",
  "Склад",
  "Кафе",
  "Офис",
  "Штаб",
];
export function door(i: number, j: number) {
  const id = j * 9 + i;
  return { x: i * 480 + 240, y: j * 480 + 390, id, type: (id + 1) % 10 };
}
export const nearDoor = () => {
  const i = Math.floor(p.x / 480),
    j = Math.floor(p.y / 480),
    d = door(i, j);
  return !p.drive && !parkBlock(i, j) && dist(d, p) < 72 ? d : null;
};
export const inside = () => p.room >= 0;
export const venue = () => venues[(p.room + 1) % 10];
export function enter() {
  const d = nearDoor();
  if (!d) return;
  p.room = d.id;
  p.rx = 0;
  p.ry = 105;
}
export function walk(x: number, y: number, dt: number) {
  const speed = (140 * dt) / Math.max(1, Math.hypot(x, y));
  p.rx = clamp(p.rx + x * speed, -140, 140);
  p.ry = clamp(p.ry + y * speed, -105, 115);
}
export const counter = () => p.ry < 5;
export const service = () =>
  [
    "Навыки",
    "Арсенал",
    "Арсенал",
    "Гараж",
    "Тюнинг",
    "Гонки",
    "Бизнес",
    "Арсенал",
    "Контракты",
    "Команда",
  ][(p.room + 1) % 10];
export function roomDraw(
  c: CanvasRenderingContext2D,
  w: number,
  h: number,
  man: (x: number, y: number, col: string, a?: number) => void,
) {
  c.save();
  c.fillStyle = "#0a0c1e";
  c.fillRect(0, 0, w, h);
  c.translate(w / 2, h * 0.48);
  const s = Math.min(w / 375, h / 550, 1.7);
  c.scale(s, s);
  const color = ["#fca672", "#70fad3", "#ff4785", "#64caff", "#ffbf44"][
    (p.room + 1) % 5
  ];
  c.shadowColor = color;
  c.shadowBlur = 22;
  c.fillStyle = color;
  c.fillRect(-175, -186, 350, 330);
  c.shadowBlur = 0;
  c.fillStyle = "#15122c";
  c.fillRect(-170, -180, 340, 320);
  for (let i = -5; i < 5; i++)
    for (let j = -4; j < 4; j++) {
      c.fillStyle = (i + j) % 2 ? "#393952" : "#32324b";
      c.fillRect(i * 32, j * 32, 31, 31);
    }
  c.textAlign = "center";
  c.font = "900 22px system-ui";
  c.fillStyle = color;
  c.fillText(venue().toUpperCase(), 0, -146);
  c.fillStyle = "#17172c";
  c.fillRect(-154, -78, 308, 46);
  c.fillStyle = color;
  c.fillRect(-154, -43, 308, 6);
  for (let i = 0; i < 5; i++) {
    c.fillStyle = ["#a36476", "#359893", "#ab9b68"][(i + p.room) % 3];
    c.fillRect(80 + i * 14, -68, 9, 16);
  }
  man(0, -95, color, 1.57);
  if (!p.found.includes(p.room)) {
    c.fillStyle = "#ffcd48";
    c.fillText("◆", -110, 2);
  }
  man(p.rx, p.ry, "#ffcb36", -1.57);
  c.fillStyle = color;
  c.fillRect(-35, 130, 70, 10);
  c.restore();
}
