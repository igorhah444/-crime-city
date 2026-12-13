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
      z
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
  const pink = i % 2 === 0,
    neon = (
      pink
        ? ["#ff388e", "#ff7841", "#ff3344", "#697aff", "#f84ade", "#ffd24a"]
        : ["#27f5fb", "#ffd44a", "#ffbd5e", "#39baff", "#56ff9e", "#f7a4ff"]
    )[z];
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
  if (key % 3 === 0) {
    R(125, 115, 92, 160, "#29283e");
    for (let n = 0; n < 5; n++) R(126, 120 + n * 36, 75, 2, "#a5a6bf");
    vehicle(166, 173, 0, "#e5518a");
  }
  const word = (
    pink
      ? ["MOTEL", "HOTEL", "CLUB", "BANK", "OASIS", "ROYAL"]
      : ["DINER", "ARCADE", "RAMEN", "PLAZA", "DISCO", "VAULT"]
  )[j % 2 ? 1 : z];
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
  if (hero && p.car % 4 === 3) c.scale(1.09, 1.22);
  if (hero && p.car % 4 === 2) c.scale(1.16, 0.96);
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
  c.translate(w / 2, h * 0.54);
  c.scale(s, s);
  c.translate(
    -cx + shake * (Math.random() - 0.5),
    -cy + shake * (Math.random() - 0.5),
  );
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 6; j++) {
      if (
        Math.abs(i * 480 + 240 - p.x) > w / s / 2 + 250 ||
        Math.abs(j * 480 + 240 - p.y) > (h / s) * 0.55 + 250
      )
        continue;
      c.drawImage(block(i, j), 480 * i, 480 * j);
      if (district(i * 480, j * 480) > Math.floor(p.xp / 300))
        R(i * 480, j * 480, 480, 480, "#0b0925ad");
    }
  particles(c, dt, true);
  for (const a of g.traffic) {
    if (
      Math.abs(a.x - cx) > (w / s) * 0.5 + 130 ||
      Math.abs(a.y - cy) > (h / s) * 0.55 + 130
    )
      continue;
    const x = a.x + (a.v ? (a.ped ? 70 : 0) : 0),
      y = a.y + (!a.v ? (a.ped ? 70 : 0) : 0);
    if (a.ped) man(x, y, colors[a.id % 5]);
    else
      vehicle(
        x,
        y,
        (a.v ? 1.57 : 0) + (a.sign < 0 ? Math.PI : 0),
        ["#df4672", "#599cf1", "#9192b3", "#916bcc"][a.id % 4],
      );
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
  vehicle(car.x, car.y, p.a, colors[p.paint], p.drive, p.car % 4 === 1);
  if (!p.drive) {
    man(p.x, p.y, "#f9cd43", p.a);
    dot(p.x, p.y - 21, 4, "#ffe543");
  }
  for (const b of g.shots) dot(b.x, b.y, 5, b.enemy ? "#ff4979" : "#fff79f");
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
    for (let y = 0; y < 2880; y += 480) {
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
