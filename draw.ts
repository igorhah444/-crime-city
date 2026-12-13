import { inside, roomDraw, door } from "./rooms";
import { partner, banner } from "./crew";
import { rivals } from "./racing";
import { chassis, part, weather, hour, parkBlock } from "./data";
import { particles } from "./effects";
import { p, colors, clamp, district, dist, type Point } from "./data";
import * as g from "./engine";
let c: CanvasRenderingContext2D;
const R = (x: number, y: number, w: number, h: number, color: string) => {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
};
function dot(x: number, y: number, r: number, col: string) {
  c.fillStyle = col;
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fill();
}
function glow(x: number, y: number, r: number, col: string) {
  const a = c.createRadialGradient(x, y, 0, x, y, r);
  a.addColorStop(0, col);
  a.addColorStop(1, col.slice(0, 7) + "00");
  c.fillStyle = a;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}
function palm(x: number, y: number) {
  c.save();
  c.translate(x, y);
  dot(6, 10, 26, "#05071b66");
  R(-4, 0, 8, 22, "#744261");
  for (let i = 0; i < 9; i++) {
    c.rotate(2.4);
    const l = 32 + (i % 4) * 5;
    for (let j = 0; j < l; j += 4) {
      const h = Math.sin((j / l) * 3.14) * 9;
      R(j, (j * j) / 130 - h, 5, h * 1.6, "#051c2e");
      R(j, (j * j) / 130 - h, 4, h, i % 2 ? "#128278" : "#086064");
      R(j, (j * j) / 130 - h, 4, 2, "#24b591");
    }
  }
  c.restore();
}
const cache = new Map<number, HTMLCanvasElement>();
function block(i: number, j: number) {
  const key = i + j * 9;
  if (cache.has(key)) return cache.get(key)!;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 480;
  if (cache.size >= 30) cache.delete(cache.keys().next().value!);
  cache.set(key, canvas);
  const old = c;
  c = canvas.getContext("2d")!;
  const z = district(i * 480, j * 480),
    base = ["#242743", "#1f3043", "#35243c", "#202842", "#30334d", "#31294d"][
      z % 6
    ];
  R(0, 0, 480, 480, base);
  for (let k = 0; k < 1100; k++)
    R(
      Math.random() * 480,
      Math.random() * 480,
      Math.random() * 5 + 1,
      2,
      "#0e102233",
    );
  for (let n = 116; n < 372; n += 43) {
    R(n, 0, 21, 3, "#ecaf51");
    R(n, 477, 21, 3, "#ecaf51");
    R(0, n, 3, 21, "#ecaf51");
    R(477, n, 3, 21, "#ecaf51");
    for (const a of [42, 436]) {
      R(n, a, 18, 3, "#8287a7");
      R(a, n, 3, 18, "#8287a7");
    }
  }
  for (let t = 0; t < 4; t++) {
    c.translate(480, 0);
    c.rotate(Math.PI / 2);
    for (let n = 5; n < 73; n += 13) {
      R(n, 86, 8, 26, "#a5aac3");
      R(480 - n - 8, 86, 8, 26, "#a5aac3");
    }
    R(83, 122, 4, 236, "#d99560");
    R(91, 92, 298, 8, "#9291b0");
  }
  R(94, 94, 292, 292, "#555674");
  for (let n = 96; n < 384; n += 24) {
    R(n, 96, 1, 288, "#383c58");
    R(96, n, 288, 1, "#383c58");
  }
  if (parkBlock(i, j)) {
    R(103, 103, 274, 274, "#135153");
    for (let n = 0; n < 6; n++) {
      R(112 + n * 44, 106, 17, 266, "#184957");
      R(104, 112 + n * 44, 272, 4, "#236158");
    }
    R(219, 95, 42, 290, "#907c80");
    R(95, 219, 290, 42, "#907c80");
    for (const x of [136, 184, 295, 344])
      for (const y of [145, 325]) palm(x, y);
    for (const [r, col] of [
      [43, "#655978"],
      [37, "#aab0cb"],
      [33, "#148bad"],
      [22, "#60d7e9"],
      [18, "#2471ae"],
      [7, "#caffff"],
    ] as const)
      dot(240, 240, r, col);
    glow(240, 240, 97, "#57fadb77");
    c = old;
    return canvas;
  }
  const pink = i % 2 === 0,
    neon = (
      pink
        ? ["#ff388e", "#ff7841", "#ff3344", "#697aff", "#f84ade", "#ffd24a"]
        : ["#27f5fb", "#ffd44a", "#ffbd5e", "#39baff", "#56ff9e", "#f7a4ff"]
    )[z % 6];
  for (let s = 0; s < 2; s++) {
    const x = 116 + s * 142;
    R(x + 7, 125, 115, 248, "#101427");
    R(x, 104, 108, 253, "#191a36");
    for (let u = 0; u < 6; u++)
      for (let v = 0; v < 4; v++)
        R(
          x + 7 + u * 16,
          301 + v * 13,
          10,
          7,
          (u + v + key) % 3 ? "#343353" : neon,
        );
    R(x - 4, 85, 116, 218, "#101126");
    R(x, 87, 108, 211, pink ? "#634469" : "#36607a");
    R(x + 5, 93, 98, 195, pink ? "#392c51" : "#283856");
    R(x + 9, 99, 90, 183, "#20213b");
    for (let n = 0; n < 3; n++) {
      const a = x + 18 + (n % 2) * 34,
        b = 120 + n * 49;
      R(a + 4, b + 5, 44, 37, "#11152f");
      R(a, b, 42, 35, "#535675");
      R(a, b, 42, 3, "#9793aa");
      dot(a + 17, b + 18, 13, "#192139");
      for (let f = 0; f < 6; f++) R(a + 7, b + 9 + f * 3, 20, 1, "#616080");
    }
    R(x - 2, 294, 112, 4, neon);
    glow(x + 55, 305, 103, neon + "45");
  }
  if (z === 8 || z === 3 || key % 7 === 1) {
    for (const x of [120, 262]) {
      R(x, 92, 98, 188, "#0b223d");
      for (let n = 0; n < 11; n++) {
        R(x + 3, 96 + n * 16, 90, 12, n % 3 ? "#195277" : "#246293");
        for (let l = 0; l < 5; l++)
          R(x + l * 18, 96 + n * 16, 2, 12, "#15273b");
      }
      R(x + 12, 103, 71, 65, "#273c5c");
      dot(x + 47, 137, 26, "#101932");
      dot(x + 47, 137, 22, "#526989");
      dot(x + 47, 137, 18, "#1b284b");
      c.font = "900 22px system-ui";
      c.fillStyle = "#77abc8";
      c.fillText("H", x + 37, 145);
    }
  }
  if (z === 7 || z === 10 || z === 11) {
    for (const x of [120, 262])
      for (let n = 0; n < 4; n++) {
        const y = 95 + n * 46;
        R(x, y, 98, 43, "#15172b");
        R(
          x + 2,
          y,
          94,
          38,
          z === 11 ? "#72454a" : z === 10 ? "#76859d" : "#a15737",
        );
        for (let t = 0; t < 10; t++)
          R(x + 6 + 9 * t, y + 4, 3, 30, "#18132a50");
      }
  }
  if (key % 3 === 0) {
    R(125, 115, 92, 160, "#29283e");
    for (let n = 0; n < 5; n++) R(126, 120 + n * 36, 75, 2, "#a5a6bf");
    vehicle(166, 173, 0, "#e5518a");
  }
  const word =
    ["", "", "", "", "", "", "VINYL", "STEEL", "TRUST", "NIGHT", "FLY", "VOID"][
      z
    ] ||
    (pink
      ? ["MOTEL", "HOTEL", "CLUB", "BANK", "OASIS", "ROYAL"]
      : ["DINER", "ARCADE", "RAMEN", "PLAZA", "DISCO", "VAULT"])[
      j % 2 ? 1 : z % 6
    ];
  R(158, 281, 164, 45, "#0c1027");
  c.shadowColor = neon;
  c.shadowBlur = 14;
  c.strokeStyle = neon;
  c.lineWidth = 2;
  c.strokeRect(161, 284, 158, 39);
  c.fillStyle = neon;
  c.font = "italic 1000 29px sans-serif";
  c.textAlign = "center";
  c.fillText(word, 240, 314);
  c.shadowBlur = 0;
  for (const x of [100, 380]) {
    for (const y of [145, 325]) {
      glow(x, y, 116, neon + "40");
      if (z === 1) {
        R(x - 13, y - 13, 26, 26, "#d67539");
        for (let n = 0; n < 4; n++) R(x - 11 + n * 6, y - 11, 3, 22, "#95442e");
      } else if (z === 2) {
        dot(x, y, 16, "#ff4534");
        glow(x, y, 47, "#ff563585");
        R(x - 10, y + 13, 20, 5, "#ffcb42");
      } else palm(x, y);
    }
    R(x - 4, 101, 8, 9, "#17192a");
    R(x - 2, 80, 4, 24, "#17192a");
    glow(x, 80, 85, "#ffb86872");
    dot(x, 80, 5, "#fff6bb");
  }
  for (const x of [115, 365]) {
    R(x - 8, 367, 24, 9, "#17192a");
    R(x - 8, 364, 24, 6, "#a0786b");
    R(x - 8, 366, 24, 1, "#e6a079");
    R(x - 5, 376, 4, 4, "#272741");
    R(x + 10, 376, 4, 4, "#272741");
    for (let n = 0; n < 40; n++)
      R(
        x - 55 + Math.sin(n * 17) * 20,
        392 + n * 2,
        4 + (n % 14),
        1,
        neon + "25",
      );
  }
  c = old;
  return canvas;
}
function vehicle(
  x: number,
  y: number,
  a: number,
  col: string,
  hero = false,
  bike = false,
) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  if (hero) {
    const type = chassis(p.car);
    c.scale(
      [0.96, 1, 1.14, 1.09, 1.06, 1.19, 1.26, 1.44, 1.1, 1.16][type],
      1 + [0, 0, -0.04, 0.2, 0.04, 0.05, 0.16, 0.28, 0.1, 0.09][type],
    );
    if (part(10)) glow(0, 0, 85, colors[part(10) + 1] + "ba");
    if (g.boost) {
      for (const y of [-10, 10]) {
        glow(-57, y, 35, "#00edffad");
        R(-69, y, 34, 4, "#b3fbff");
      }
    }
  }
  if (bike) {
    for (const x of [-27, 25]) {
      R(x - 13, -6, 26, 12, "#080c19");
      R(x - 11, -3, 20, 2, "#626880");
    }
    R(-25, -8, 50, 16, col);
    R(-16, -7, 26, 14, "#201b32");
    R(15, -15, 4, 30, "#a1b7c8");
    dot(0, 0, 11, "#181831");
    dot(2, 0, 8, col);
    R(6, -6, 3, 12, "#71efff");
    glow(34, 0, 36, "#fff6b38a");
    R(25, -5, 4, 10, "#fffaba");
    glow(-31, 0, 22, "#ff145fba");
    c.restore();
    return;
  }

  if (hero) {
    glow(0, 0, 74, "#ffbf233a");
    const grad = c.createLinearGradient(30, 0, 170, 0);
    grad.addColorStop(0, "#fff6c57f");
    grad.addColorStop(1, "#fff6c500");
    c.fillStyle = grad;
    c.beginPath();
    c.moveTo(32, -14);
    c.lineTo(170, -59);
    c.lineTo(170, 59);
    c.lineTo(32, 14);
    c.fill();
  }
  R(-37, -18, 78, 42, "#070a19aa");
  for (const y of [-21, 14])
    for (const x of [-29, 16]) R(x, y, 15, 7, "#090d1c");
  R(-39, -16, 78, 32, "#080e20");
  R(-36, -19, 71, 38, "#080e20");
  R(-34, -17, 67, 34, col);
  R(-37, -14, 74, 28, col);
  R(-34, -16, 65, 2, "#ffffffaa");
  R(-34, 13, 65, 4, "#29132c55");
  R(-24, -14, 42, 28, "#10172b");
  R(7, -12, 8, 24, "#366185");
  R(8, -10, 2, 20, "#71baca");
  R(-14, -13, 19, 26, col);
  R(-12, -11, 15, 2, "#fff7b1");
  for (let n = -23; n < -14; n += 4) R(n, -10, 2, 20, "#43516a");
  for (const y of [-14, 6]) {
    R(33, y, 5, 8, "#fffedb");
    R(-38, y, 5, 8, "#ff2146");
    glow(-39, y + 4, 21, "#ff153eab");
    if (hero) glow(38, y + 3, 22, "#fffac297");
  }
  R(-32, -18, 4, 36, "#161729");
  R(-32, -17, 2, 34, col);
  for (const y of [-18, 16]) {
    R(8, y - 1, 5, 4, col);
    R(-24, y, 46, 2, "#13193877");
    R(-9, y, 6, 1, "#fff6cc");
  }
  R(19, -12, 12, 2, "#fff9");
  R(19, 10, 12, 2, "#12153166");
  if (hero && p.fuel < 70) {
    for (let i = 0; i < (100 - p.fuel) / 6; i++)
      R(20 + (i % 8), -9 + (i % 16), 3, 2, i % 2 ? "#362845" : "#a1695d");
  }
  if (hero) {
    if (chassis(p.car) === 6 || chassis(p.car) === 7) {
      R(-33, -15, 38, 30, col);
      for (let n = 0; n < 5; n++) R(-31, -12 + n * 6, 33, 2, "#19233988");
    }
    if (part(9)) R(7, -12, 9, 24, "rgba(6,9,25," + part(9) * 0.26 + ")");
    if (part(11)) R(-37, -22, 5, 44, colors[part(11)]);
    for (const y of [-21, 18])
      for (const x of [-27, 17])
        R(x, y, 10, 3, part(8) ? colors[part(8)] : "#586688");
    for (let n = 0; n < p.car % 6; n++) R(19 + n * 2, -6, 1, 12, "#20192d99");
  }
  if (hero && p.tune > 0) {
    R(-12, -5, 17, 4, "#191a32");
    R(-12, 1, 17, 4, "#191a32");
  }
  c.restore();
}
function man(x: number, y: number, col: string, a = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  dot(1, 4, 14, "#08091c88");
  const player = x === p.x && y === p.y;
  const stride =
    player && g.speed < 10
      ? 0
      : Math.sin(performance.now() / (player ? 68 : 128) + x * 0.01) * 7;
  for (const side of [-1, 1]) {
    R(-6 + side * stride, side * 6 - 3, 11, 6, "#141534");
    R(3 + side * stride, side * 6 - 3, 3, 6, "#dde1ea");
    const arm = player && g.input?.fire ? 10 : -side * stride;
    R(arm - 6, side * 12 - 3, 13, 6, col);
    R(arm + 6, side * 12 - 2, 4, 4, "#dc9175");
  }
  R(-8, -12, 15, 24, col);
  R(-6, -8, 14, 16, "#c48573");
  R(-7, -8, 11, 16, "#150f29");
  R(5, -7, 3, 14, "#11152a");
  c.restore();
}
let cx = p.x,
  cy = p.y,
  zoom = 1,
  lastDraw = 0;
export function draw(canvas: HTMLCanvasElement, map: HTMLCanvasElement) {
  const w = innerWidth,
    h = innerHeight,
    dpr = Math.min(devicePixelRatio, [1, 1.25, 1.65][p.quality]),
    now = performance.now(),
    dt = Math.min(0.06, (now - lastDraw) / 1000),
    ease = 1 - Math.exp(-dt * 9);
  lastDraw = now;
  if (Math.hypot(p.x - cx, p.y - cy) > 280) {
    cx = p.x;
    cy = p.y;
  }
  cx += (p.x + Math.cos(p.a) * g.speed * 0.17 - cx) * ease;
  cy += (p.y + Math.sin(p.a) * g.speed * 0.17 - cy) * ease;
  zoom += (1 - g.speed / 2700 - zoom) * ease;
  const shake = Math.max(0, g.flash) * p.shake * 0.65;
  const s = clamp(w / 1080, 0.72, 1.35) * zoom;
  if (
    canvas.width !== Math.round(w * dpr) ||
    canvas.height !== Math.round(h * dpr)
  ) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  c = canvas.getContext("2d")!;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  R(0, 0, w, h, "#101830");
  if (inside()) return roomDraw(c, w, h, man);
  c.translate(w / 2, h * 0.54);
  c.scale(s, s);
  c.translate(
    -cx + shake * (Math.random() - 0.5),
    -cy + shake * (Math.random() - 0.5),
  );
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 12; j++) {
      if (
        Math.abs(i * 480 + 240 - p.x) > w / s / 2 + 250 ||
        Math.abs(j * 480 + 240 - p.y) > (h / s) * 0.55 + 250
      )
        continue;
      c.drawImage(block(i, j), 480 * i, 480 * j);
      if (!parkBlock(i, j)) {
        const d = door(i, j);
        R(d.x - 19, d.y - 14, 38, 10, "#142b3a");
        R(d.x - 15, d.y - 12, 30, 4, "#5ef2cd");
        if (!p.drive) {
          glow(d.x, d.y, 60, "#4affbb75");
          c.font = "bold 22px system-ui";
          c.fillStyle = "#82ffcf";
          c.fillText("↑", d.x - 8, d.y + 15);
        }
      }
      for (const side of [0, 1]) {
        const x = i * 480 + (side ? 78 : 13),
          y = j * 480 + (side ? 12 : 78);
        R(x - 6, y - 6, 12, 12, "#111528");
        const led = g.signal(i * 480, j * 480) === side ? "#49ffab" : "#ff3851";
        dot(x, y, 4, led);
        if (p.quality) glow(x, y, 19, led + "78");
      }
      if (district(i * 480, j * 480) > Math.floor(p.xp / 300))
        R(i * 480, j * 480, 480, 480, "#0b0925ad");
    }
  particles(c, dt, true);
  for (const a of g.visibleTraffic(
    cx,
    cy,
    (w / s) * 0.5 + 140,
    (h / s) * 0.55 + 140,
  )) {
    if (
      Math.abs(a.x - cx) > (w / s) * 0.5 + 130 ||
      Math.abs(a.y - cy) > (h / s) * 0.55 + 130
    )
      continue;
    const x = a.x + (a.v ? (a.ped ? 70 : 0) : 0),
      y = a.y + (!a.v ? (a.ped ? 70 : 0) : 0);
    if (a.ped)
      man(
        x,
        y,
        colors[(a.id + district(x, y)) % 5],
        (a.v ? 1.57 : 0) + (a.sign < 0 ? Math.PI : 0),
      );
    else
      vehicle(
        x,
        y,
        (a.v ? 1.57 : 0) + (a.sign < 0 ? Math.PI : 0),
        a.id % 9 === 0
          ? "#f5b432"
          : a.id % 11 === 0
            ? "#bfcaec"
            : ["#df4672", "#599cf1", "#9192b3", "#916bcc"][
                (a.id + district(x, y)) % 4
              ],
      );
  }
  if (p.race >= 0)
    rivals().forEach((a, i) =>
      vehicle(a.x, a.y, a.a, i ? "#f65087" : "#65efcd"),
    );
  for (const o of g.obstacles) {
    R(o.x - 25, o.y - 19, 50, 42, "#0e1123");
    R(o.x - 22, o.y - 17, 44, 32, o.road ? "#dddfee" : "#957754");
    for (let i = 0; i < 5; i++)
      R(o.x - 20 + i * 9, o.y - 16, 5, 30, o.road ? "#f34051" : "#5e3a32");
  }
  if (p.heat > 4) {
    const { x, y } = g.heli;
    glow(x, y, 128, "#ffecab7a");
    dot(x, y, 22, "#1a2036");
    dot(x, y, 14, "#5797c4");
    c.save();
    c.translate(x, y);
    c.rotate(p.clock * 26);
    R(-55, -3, 110, 6, "#111827ca");
    R(-3, -55, 6, 110, "#111827ca");
    c.restore();
  }
  if (p.escort >= 0) {
    man(partner.x, partner.y, colors[p.hue], p.a);
    c.fillStyle = colors[p.hue];
    c.font = "bold 19px sans-serif";
    c.fillText(banner(), partner.x - 7, partner.y - 19);
  }
  const t = p.target;
  if ([1, 7, 10, 3].includes(g.kind()) && !(g.kind() === 3 && p.step))
    vehicle(t.x, t.y, p.step * 1.57, "#ff638b");
  if (g.kind() === 6) man(t.x, t.y, "#39ff93");
  for (const m of g.mobs) {
    if (m.cop && m.fast) {
      vehicle(m.x, m.y, Math.atan2(p.y - m.y, p.x - m.x), "#c4deff");
      R(
        m.x - 11,
        m.y - 4,
        22,
        8,
        Math.sin(performance.now() / 90) > 0 ? "#ff315b" : "#228fff",
      );
      continue;
    }
    if (m.boss) {
      dot(m.x, m.y, 23, "#ffcf33");
      glow(m.x, m.y, 80, "#ff345ea1");
    }
    glow(m.x, m.y, 38, m.cop ? "#3377ff99" : "#ff125488");
    man(m.x, m.y, m.cop ? "#379bff" : "#fa3576");
    R(m.x - 12, m.y - 21, m.hp * 0.32, 3, "#ff3872");
  }
  const car = p.drive ? p : p.park;
  if (p.drive && g.speed > 260) {
    c.save();
    c.translate(p.x, p.y);
    c.rotate(p.a);
    for (const y of [-14, 12]) {
      const len =
        (g.speed - 260) * (0.45 + 0.12 * Math.sin(performance.now() / 55));
      R(-36 - len, y, len, 3, "#ff4a7888");
      R(-36 - len * 0.4, y, len * 0.4, 2, "#ff99ad");
    }
    c.restore();
  }
  vehicle(car.x, car.y, p.a, colors[p.paint], p.drive, chassis(p.car) === 1);
  if (!p.drive) {
    man(p.x, p.y, colors[p.shirt], p.a);
    dot(p.x, p.y - 21, 4, "#ffe543");
  }
  for (const b of g.shots) dot(b.x, b.y, 5, b.enemy ? "#ff4979" : "#fff79f");
  c.save();
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const day = Math.max(0, Math.sin(((hour() - 6) * Math.PI) / 12));
  if (day) {
    c.globalCompositeOperation = "screen";
    R(0, 0, w, h, "rgba(244,192,132," + day * 0.23 + ")");
    c.globalCompositeOperation = "source-over";
  }
  if (weather() === 2) R(0, 0, w, h, "#b4d2ec40");
  if (weather() === 1) {
    R(0, 0, w, h, "#2564a328");
    for (let n = 0; n < 55 * (1 + p.quality); n++) {
      const y = (n * 1337 + p.clock * 640) % h,
        x = (n * 137 - y * 0.26 + w) % w;
      R(x, y, 1, 11, "#afebff72");
    }
  }
  c.restore();
  particles(c, dt, false);
  if (g.muzzle > 0) glow(p.x, p.y, 95, "#ffd96677");
  function marker(o: Point, color: string, label: string) {
    const dx = o.x - p.x,
      dy = o.y - p.y,
      ratio = Math.min(
        1,
        (w / 2 - 42) / s / Math.abs(dx || 1),
        (h * 0.4 - 48) / s / Math.abs(dy || 1),
      );
    c.save();
    c.translate(p.x + dx * ratio, p.y + dy * ratio);
    c.scale(1 / s, 1 / s);
    glow(0, 0, 65, color + "55");
    c.translate(0, -6 + Math.sin(performance.now() / 210) * 4);
    c.rotate(0.7854);
    R(-18, -18, 36, 36, "#121329");
    R(-15, -15, 30, 30, color);
    c.rotate(-0.7854);
    c.textAlign = "center";
    c.fillStyle = "#131325";
    c.font = "900 22px sans-serif";
    c.fillText(label, 0, 7);
    R(-31, 27, 62, 21, "#0f1024ed");
    c.fillStyle = "white";
    c.font = "bold 13px sans-serif";
    c.fillText(Math.ceil(dist(p, o) / 5) + " м", 0, 42);
    c.restore();
  }
  if (g.input.fire && Math.hypot(g.aimStick.x, g.aimStick.y) > 12) {
    c.save();
    c.translate(p.x, p.y);
    c.rotate(Math.atan2(g.aimStick.y, g.aimStick.x));
    for (let i = 40; i < 240; i += 16) R(i, -1, 7, 2, "#fff590ae");
    c.restore();
  }
  if (g.event) marker(g.event, "#42f4cd", "?");
  if (p.active && [2, 8].includes(g.kind()) && p.job !== 12) {
    const enemy = g.mobs
      .filter((m) => !m.cop)
      .sort((a, b) => dist(p, a) - dist(p, b))[0];
    if (enemy && dist(p, enemy) > 230) marker(enemy, "#ff6789", "!");
  } else if (p.job >= 0 && g.kind() !== 4) marker(t, "#ffd43c", "!");
  for (const a of g.sparks) {
    c.save();
    c.translate(a.x, a.y - 32);
    c.scale(1 / s, 1 / s);
    c.globalAlpha = Math.min(1, a.life * 4);
    c.font = "900 17px system-ui";
    c.textAlign = "center";
    c.lineWidth = 4;
    c.strokeStyle = "#13152a";
    c.strokeText(a.text, 0, 0);
    c.fillStyle = a.text.startsWith("+") ? "#65ffad" : "#fff8c6";
    c.fillText(a.text, 0, 0);
    c.restore();
  }
  if (g.flash > 0)
    R(p.x - w / s, p.y - h / s, (w * 2) / s, (h * 2) / s, "#ff225533");
  c = map.getContext("2d")!;
  c.setTransform(1, 0, 0, 1, 0, 0);
  R(0, 0, 240, 240, "#11142a");
  c.translate(120, 120);
  c.scale(0.21, 0.21);
  c.translate(-p.x, -p.y);
  for (let x = 0; x < 4320; x += 480)
    for (let y = 0; y < 5760; y += 480) {
      R(x + 65, y + 65, 350, 350, "#454565");
      R(x + 86, y + 86, 308, 308, "#30304e");
    }
  if (p.job >= 0 && g.kind() !== 4) {
    c.strokeStyle = "#ffcf34";
    c.lineWidth = 14;
    c.beginPath();
    c.moveTo(p.x, p.y);
    c.lineTo(p.x, t.y);
    c.lineTo(t.x, t.y);
    c.stroke();
    dot(t.x, t.y, 31, "#ffcf34");
  }
  for (const o of g.mobs) {
    if (o.cop) dot(o.x, o.y, 115, "#ff394f33");
    dot(o.x, o.y, 20, o.cop ? "#599cff" : "#ff466e");
  }
  if (g.event) dot(g.event.x, g.event.y, 25, "#4ef5cc");
  c.translate(p.x, p.y);
  c.rotate(p.a);
  c.fillStyle = "#55f7ff";
  c.beginPath();
  c.moveTo(55, 0);
  c.lineTo(-38, -40);
  c.lineTo(-20, 0);
  c.lineTo(-38, 40);
  c.fill();
}

export function preview(el: HTMLCanvasElement | null) {
  if (!el) return;
  const old = c;
  c = el.getContext("2d")!;
  c.setTransform(1, 0, 0, 1, 0, 0);
  R(0, 0, 560, 170, "#17192e");
  for (let n = 0; n < 560; n += 34) R(n, 0, 1, 170, "#32374b");
  c.translate(280, 85);
  c.scale(2.4, 2.4);
  vehicle(0, 0, 0, colors[p.paint], true, chassis(p.car) === 1);
  c = old;
}
