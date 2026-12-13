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
  p.ry = clamp(p.ry + y * speed, -20, 115);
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
  const kind = (p.room + 1) % 10;
  for (const x of [-145, 72]) {
    c.fillStyle = "#101329";
    c.fillRect(x, -126, 74, 40);
    for (let i = 0; i < 5; i++) {
      c.fillStyle = i % 2 ? color : "#8586a1";
      c.fillRect(x + i * 14 + 4, -118, 9, 24);
    }
  }
  for (const x of [-146, 126]) {
    c.fillStyle = "#1d203b";
    c.fillRect(x, 26, 23, 89);
    if (kind === 5 || kind === 7 || kind === 0) {
      c.fillStyle = color;
      c.fillRect(x, 22, 22, 81);
      for (let i = 0; i < 3; i++) {
        c.fillStyle = "#25234466";
        c.fillRect(x + 3, 24 + i * 27, 17, 24);
      }
    } else {
      for (let i = 0; i < 3; i++) {
        c.fillStyle = kind === 6 ? "#a56b3b" : "#657895";
        c.fillRect(x, 28 + i * 28, 22, 23);
        c.fillStyle = "#24253b";
        c.fillRect(x + 4, 35 + i * 28, 14, 4);
      }
    }
  }
  if (kind === 5) {
    for (let x = -3; x <= 3; x++)
      for (let y = 0; y < 4; y++) {
        c.fillStyle = ["#a655a6", "#188e93", "#326ca2", "#423869"][
          Math.abs(x + y + Math.floor(p.clock * 3)) % 4
        ];
        c.fillRect(x * 26 - 12, y * 26 + 2, 24, 24);
      }
    man(63, 61, "#eb6992", p.clock);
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
