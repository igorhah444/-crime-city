import { inside, walk } from "./rooms";
import { storyJob, storyZone, sequel } from "./story";
import { assist, work, politics } from "./crew";
import { grid, raceTick, payout, series, limits, lengths } from "./racing";
import { chassis, part, weather, hour, parkBlock } from "./data";
import { burst } from "./effects";
import {
  p,
  save,
  level,
  dist,
  clamp,
  district,
  unlocked,
  reward,
  topSpeed,
  income,
  jobs,
  zones,
  names,
  gangs,
  type Point,
} from "./data";
export let panel = "",
  notice = "",
  until = 0,
  scene = false;
export const input = { x: 0, y: 0, fire: false, keys: new Set<string>() };
export let audio: AudioContext | undefined;
export function wake() {
  audio ??= new AudioContext();
  if (audio.state === "suspended") audio.resume();
}
export function beep(f = 440, t = 0.1, m = false) {
  if (!audio || !(m ? p.music && p.musicVol : p.sound && p.sfxVol)) return;
  const o = audio.createOscillator(),
    g = audio.createGain();
  o.type = m
    ? p.radio === 3 || p.radio === 1
      ? "sine"
      : "triangle"
    : "sawtooth";
  o.frequency.value = f;
  o.frequency.exponentialRampToValueAtTime(
    f * (m ? 0.99 : 0.3),
    audio.currentTime + t,
  );
  g.gain.value = m ? 0.0008 * p.musicVol : 0.00045 * p.sfxVol;
  g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + t);
  o.connect(g).connect(audio.destination);
  o.start();
  o.stop(audio.currentTime + t);
}
export const stations = [
  "Synthwave",
  "Hip-hop",
  "Electronic",
  "Ambient",
  "Night drive",
];
const notes = [
  [110, 110, 165, 220, 98, 147, 196, 147],
  [73, 110, 146, 73, 98, 131, 110, 82],
  [165, 330, 247, 165, 392, 330, 247, 294],
  [220, 330, 440, 494, 294, 392, 440, 330],
  [82, 164, 196, 246, 110, 165, 220, 196],
];
let beat = 0;
setInterval(() => {
  if (document.hidden || panel) return;
  const n = beat++ % 16;
  const station = p.drive ? p.radio : district(p.x, p.y) % 5;
  if (n % [2, 3, 1, 4, 2][station] === 0 || p.heat > 2)
    beep(
      notes[station][(n + Math.floor(beat / 16)) % 8],
      station === 3 ? 1.9 : 0.42,
      true,
    );
  if (station !== 3 && n % 4 === 0) beep(62, 0.18, true);
  if (weather() === 1 && n % 2 === 0) beep(1140 + Math.random() * 605, 0.024);
  if (p.drive && speed > 20) beep(60 + speed / 5, 0.22);
  if (Math.random() < 0.012) beep(320, 0.3);
}, 165);
export function toast(s: string) {
  notice = s;
  until = performance.now() + 2400;
}
export function menu(s = "") {
  panel = s;
  aimStick.x = aimStick.y = 0;
  input.fire = false;
  input.x = input.y = 0;
  input.keys.clear();
  beep();
  save();
}
export const mobs: {
  x: number;
  y: number;
  hp: number;
  boss?: boolean;
  cop: boolean;
  fast: boolean;
  cool: number;
}[] = [];
export const shots: {
  x: number;
  y: number;
  dx: number;
  dy: number;
  life: number;
  dmg: number;
  enemy: boolean;
}[] = [];
export const traffic = Array.from({ length: 392 }, (_, i) => {
  const v = i % 2,
    sign = i % 4 < 2 ? 1 : -1,
    ped = i >= 154;
  const lane = Math.floor(i / 4) % (v ? 9 : 12);
  const axis = lane * 480 + (ped ? 25 : sign * (v ? -46 : 46));
  const length = v ? 5760 : 4320,
    along =
      (Math.floor(i / (v ? 36 : 48)) * (v ? 1140 : 1080) +
        lane * 187 +
        (sign > 0 ? 756 : 59) +
        (ped ? i * 133 : 0)) %
      length;
  return {
    x: v ? (axis + 4320) % 4320 : along,
    y: v ? along : (axis + 5760) % 5760,
    id: i,
    ped,
    v,
    sign,
  };
});
let frameIndex = 0;
const buckets = new Map<number, typeof traffic>();
export function visibleTraffic(x: number, y: number, w: number, h: number) {
  const result: typeof traffic = [];
  for (
    let a = Math.max(0, Math.floor((x - w) / 480));
    a <= Math.min(8, Math.floor((x + w) / 480));
    a++
  )
    for (
      let b = Math.max(0, Math.floor((y - h) / 480));
      b <= Math.min(11, Math.floor((y + h) / 480));
      b++
    ) {
      const list = buckets.get(a + b * 9);
      if (list) result.push(...list);
    }
  return result;
}
export let speed = 0,
  progress = 0,
  mag = 12,
  flash = 0,
  muzzle = 0;
let delay = 0,
  spawnTimer = 0,
  eventTimer = 8,
  hit = 0;
export let event: {
  x: number;
  y: number;
  name: string;
  type: number;
  ttl: number;
  z: number;
} | null = null;
const kinds = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 2, 6, 4, 3, 0, 7, 8, 11, 0, 1, 8, 3, 4,
  5, 6, 7, 11, 9, 10, 11,
];
export function kind() {
  if (p.job >= 32 && p.job < 62) {
    if (p.route === 2 && p.phase === 1 && [42, 52].includes(p.job)) return 2;
    return sequel[p.job - 32][p.phase === 0 ? 2 : 3];
  }
  return kinds[p.job] ?? -1;
}
export const rules = [
  "Два адреса",
  "Перехват на кольце",
  "Три соперника",
  "Заберите и верните авто",
  "Снизьте розыск до нуля",
  "Три точки",
  "Сохраните здоровье союзника",
  "Догоните фургон",
  "Шесть соперников",
  "Пять точек",
  "Дистанция до 68 м",
  "Удерживайте метку 6 с",
  "Удерживайте площадь 6 с",
  "Защита под розыском",
  "Розыск 4 звезды",
  "Вторая машина под охраной",
  "Доставка на время",
  "Груз с охраной",
  "Две волны",
  "Удерживайте метку 10 с",
  "Такси без аварий",
  "Сверхбыстрый перехват",
  "Зачистка за 45 с",
  "Угон под обстрелом",
  "Пять звёзд без перекраски",
  "Спринт с полицией",
  "Оборона от двух волн",
  "Перехват с розыском",
  "Касса и побег",
  "Семь точек без ремонта",
  "Близко к кортежу • 36 м",
  "Захват и доставка",
];
export const goal = () =>
  p.job === 62
    ? "Найти тайник " + (p.step + 1) + "/" + (3 + (p.seed % 3))
    : p.job === 28 && p.step
      ? "Сбросьте розыск"
      : p.job === 31 && p.step
        ? "Доставьте добычу"
        : p.job < 0
          ? "Выберите контракт"
          : [
              p.step ? "Доставьте посылку" : "Заберите посылку",
              "Догоните машину",
              "Победите банду",
              p.step ? "Вернитесь в гараж" : "Выйдите и удерживайте E",
              "Уйдите от полиции",
              "Пройдите точки " +
                p.step +
                "/" +
                (3 + Math.floor(Math.min(p.job, 31) / 10)),
              "Защитите союзника",
              "Перехватите груз",
              "Зачистите склад",
              "Гонка • точка " + (p.step + 1),
              "Сопроводите авто",
              "Заберите кассу",
            ][kind()];
export const timed = () =>
  p.job === 62 || [1, 5, 7, 9].includes(kind()) || [16, 22].includes(p.job);
export function free(x: number, y: number) {
  if (x < 12 || y < 12 || x > 4308 || y > 5748 || district(x, y) > unlocked())
    return false;
  const a = Math.abs((x % 480) - 240),
    b = Math.abs((y % 480) - 240);
  if (parkBlock(Math.floor(x / 480), Math.floor(y / 480)))
    return a > 42 || b > 42;
  return a >= 138 || b >= 138 || a < 17;
}
function move(o: Point, x: number, y: number) {
  if (free(o.x + x, o.y)) o.x += x;
  if (free(o.x, o.y + y)) o.y += y;
}
function target(i: number) {
  const z = p.zone;
  p.target = {
    x: 1440 * (z % 3) + 480 * (1 + (i % 2)),
    y: 1440 * Math.floor(z / 3) + 480 * (1 + (Math.floor(i / 2) % 2)),
  };
}
function clear() {
  shots.length = mobs.length = 0;
  progress = 0;
  obstacles.length = 0;
  p.active = false;
  p.ally = 100;
}
export const sparks: { x: number; y: number; text: string; life: number }[] =
  [];
function pop(o: Point, text: string) {
  sparks.push({ x: o.x, y: o.y, text, life: 0.7 });
}
export let result = { race: -1, job: 0, cash: 0, xp: 0, bonus: 0, up: false };
export function next() {
  const chapter = storyZone(p.story);
  if (p.story < 50 && chapter <= unlocked())
    return { j: storyJob(p.story), z: chapter };
  const z = district(p.x, p.y);
  const list = [5, 7, 2, 9, 3, 6, 8, 11, 10, 1, 0, 4];
  return {
    j:
      list.find((j, i) => !p.done.includes(j) && j !== result.job) ??
      list[(list.indexOf(result.job) + 1) % list.length],
    z,
  };
}
export function start(j: number, z: number, quick = false) {
  p.race = -1;
  p.clean = true;
  speed = 0;
  slip = 0;
  until = 0;
  clear();
  p.phase = 0;
  p.room = -1;
  p.job = j;
  p.zone = z;
  p.step = 0;
  p.left =
    52 +
    dist(p, { x: (z % 3) * 1440 + 720, y: Math.floor(z / 3) * 1440 + 720 }) /
      100;
  target(
    dist(p, { x: (z % 3) * 1440 + 480, y: Math.floor(z / 3) * 1440 + 480 }) <
      250
      ? 1
      : 0,
  );
  if (j === 1 && dist(p, { x: p.target.x + 480, y: p.target.y }) < 135) {
    p.target.x += 255;
    p.step = 2;
    p.a = Math.PI;
  }
  if (j === 2 && quick && p.story === 2 && district(p.x, p.y) === z) {
    p.target = { x: p.x, y: p.y };
  }
  if (kind() === 4) p.heat = j === 24 ? 5 : j === 14 ? 4 : 3 + z * 0.35;
  if ([13, 25, 27].includes(j)) p.heat = 3;
  if (p.side === gangs[0] && j >= 6) p.ammo += 25;
  if (p.side === gangs[1] && j >= 6) p.armor = Math.min(100, p.armor + 20);
  if ([17, 23].includes(j)) for (let i = 0; i < 4; i++) spawn();
  if (j === 62) {
    p.seed = 1 + Math.floor(Math.random() * 65535);
    p.left = 45 + dist(p, p.target) / 120;
    cacheTarget();
  }
  if (j === 22) p.left = 45 + dist(p, p.target) / 200;
  scene =
    j === storyJob(p.story) &&
    p.story < 50 &&
    (!quick || [5, 42, 52].includes(j));
  menu(scene ? "Сюжет" : "");
}
export function enterRace(i: number, z: number) {
  start(9, z);
  p.race = i;
  p.step = 0;
  p.target = grid(0);
  p.raceTime = p.slide = 0;
  drift = 0;
  menu();
}
export const obstacles: { x: number; y: number; hp: number; road: boolean }[] =
  [];
export let heli = { x: 0, y: 0 },
  siren = 0;
export const aimStick = { x: 0, y: 0 };
export function reload() {
  if (mag < 12 && delay <= 0) {
    mag = 12;
    delay = 1.2 - p.skills[5] * 0.2;
    beep(515);
  }
}
function finish() {
  if (p.job >= 32 && p.job < 62 && !p.phase) {
    clear();
    p.phase = 1;
    p.step = 0;
    p.left = 60;
    target(p.target.x % 1440 > 720 ? 0 : 1);
    if (kind() === 4) p.heat = 5;
    toast("2/2 • " + goal());
    save();
    return;
  }
  const prize = p.race >= 0 ? payout(p.race, p.zone) : reward();
  const bonus = p.clean ? Math.round(prize * 0.2) : 0;
  const cash = prize + bonus,
    z = p.zone;
  const xp = 65 + z * 10 + (p.talents[3] === 2 ? 35 : 0);
  result = {
    race: p.race,
    job: p.job,
    cash,
    xp,
    bonus,
    up: (p.xp % 100) + xp >= 100,
  };
  p.money += cash;
  p.wins++;
  p.bank += Math.min(500, Math.floor(p.bank * 0.01));
  work();
  p.xp += xp;
  p.rep += 10 + z;
  p.control[z] = Math.min(
    100,
    p.control[z] +
      (p.job === 12 ? 30 : 8) +
      p.skills[7] +
      (p.talents[3] === 1 ? 6 : 0),
  );
  p.respect[z] = Math.min(100, p.respect[z] + (p.side === gangs[z] ? 12 : 6));
  if (!p.done.includes(p.job)) p.done.push(p.job);
  if (
    p.story < 50 &&
    p.race < 0 &&
    p.job === storyJob(p.story) &&
    (p.story < 20 || p.zone === storyZone(p.story))
  ) {
    p.story++;
    if (p.story === 50)
      p.ending =
        p.found.length >= 12
          ? "Свободный город"
          : p.route === 2
            ? "Железная корона"
            : "Союз районов";

    if (p.story === 20 && !p.cars.includes(24)) {
      p.cars.push(24);
      p.rep += 100;
    }
  }
  clear();
  p.race = -1;
  p.job = -1;
  until = 0;
  speed = 0;
  menu("Итоги");
  beep(660, 0.25);
  if (audio) {
    setTimeout(() => beep(880, 0.2), 90);
    setTimeout(() => beep(1320, 0.35), 190);
  }
}
function fail() {
  clear();
  p.race = -1;
  p.job = -1;
  toast("Контракт сорван • выберите новый");
  save();
}
export function car() {
  if (inside()) {
    p.room = -1;
    return;
  }
  if (p.drive) {
    p.drive = false;
    p.park = { x: p.x, y: p.y };
    move(p, 30, 0);
    speed = 0;
  } else if (dist(p, p.park) < 80 && p.fuel > 0) p.drive = true;
  else if (kind() === 3 && dist(p, p.target) < 65 && !p.step) {
    progress += 0.45;
  } else toast("Подойдите к машине или откройте гараж");
  beep(170);
}
function spawn(cop = false) {
  const a = Math.random() * 6.28;
  let x = p.x + Math.cos(a) * 280,
    y = p.y + Math.sin(a) * 280;
  if (!free(x, y)) {
    x = Math.round(p.x / 480) * 480;
    y = p.y + (p.y % 1440 > 720 ? -190 : 190);
  }
  if (free(x, y))
    mobs.push({
      x,
      y,
      hp: 45 + 10 * p.zone + (cop ? 15 : 0),
      cop,
      fast: Math.random() < 0.5,
      cool: 1,
    });
}
function hurt(n: number) {
  if (hit > 0) return;
  p.clean = false;
  hit = 0.42;
  flash = 0.2;
  burst(p, "#ffb835", 20);
  beep(90, 0.2);
  if (p.drive) {
    p.fuel = Math.max(
      0,
      p.fuel -
        (n *
          [0.85, 1.3, 1, 0.5, 0.75, 0.9, 0.6, 0.4, 0.8, 0.65][chassis(p.car)]) /
          (1 + p.tune * 0.12 + part(7) * 0.2),
    );
    if (!p.fuel) car();
  } else {
    p.hp -= Math.max(0, n - p.armor);
    p.armor = Math.max(0, p.armor - n);
  }
  if (p.job === 20) fail();
  if (p.hp <= 0) {
    fail();
    Object.assign(p, {
      hp: 100,
      drive: true,
      fuel: 100,
      ammo: 90,
      x: 480,
      y: 636,
      heat: 0,
      money: Math.floor(p.money * 0.95),
    });
    toast("Задержание • штраф 5%");
    save();
  }
}
function shoot(a: Point, b: Point, enemy = false) {
  const angle = Math.atan2(b.y - a.y, b.x - a.x);
  if (!enemy) muzzle = 0.09;
  burst(
    { x: a.x + Math.cos(angle) * 20, y: a.y + Math.sin(angle) * 20 },
    "#fffab0",
    4,
  );
  shots.push({
    x: a.x,
    y: a.y,
    dx: Math.cos(angle) * (enemy ? 240 : 720),
    dy: Math.sin(angle) * (enemy ? 240 : 720),
    life: enemy ? 1.3 : 0.65,
    dmg: enemy
      ? 9
      : 24 +
        p.gun * 2 +
        p.skills[0] * 7 +
        p.mods[p.gun] * 8 +
        (p.talents[1] === 1 ? 15 : 0),
    enemy,
  });
}
function cacheTarget() {
  const t = grid((p.seed + p.step) % 4);
  const k = (p.seed >> (p.step * 2)) % 4;
  p.target = {
    x: t.x + (k < 2 ? (k ? 168 : -168) : 0),
    y: t.y + (k >= 2 ? (k === 2 ? 168 : -168) : 0),
  };
}
function mission(dt: number) {
  if (p.job < 0) return;
  if (p.race >= 0) {
    const was = p.step,
      finished = raceTick(dt, drift);
    drift = 0;
    if (finished === true) return finish();
    if (finished === false) {
      fail();
      toast("Заезд проигран • повтор в меню гонок");
      return;
    }
    if (was !== p.step) beep(920);
    return;
  }
  const k = kind(),
    d = dist(p, p.target),
    near = d < (p.job === 0 && p.step ? 78 : 51),
    t = p.target;
  if (timed() && (p.left -= dt) <= 0) return fail();
  if (p.job === 62) {
    if (near) {
      if (++p.step >= 3 + (p.seed % 3)) return finish();
      if ((p.seed + p.step) % 3 === 0) spawn();
      cacheTarget();
      beep(920);
    }
    return;
  }
  if (p.job === 28 && p.step) {
    if (!p.heat) finish();
    return;
  }
  if (p.job === 31 && p.step) {
    if (near) finish();
    return;
  }
  if (k === 4) {
    if (!p.heat) finish();
    return;
  }
  if (k === 0 && near) {
    if (p.step) return finish();
    p.step++;
    target(t.x % 1440 > 720 ? 0 : 1);
    beep(850);
    pop(p, "Посылка ✓");
    return;
  }
  if (k === 1 || k === 7 || k === 10) {
    if (p.job === 1 && !p.active && !near) {
      if (speed < 30) return;
      p.active = true;
    }
    if (k === 10 && !p.active) {
      if (d < 115) p.active = true;
      return;
    }
    if (k !== 10 && (near || (p.job === 1 && d < 80))) return finish();
    if (k === 10 && d > (p.job === 30 ? 180 : 340)) return fail();
    const v = dt * (k === 10 ? 83 : p.job === 21 ? 246 : k === 1 ? 150 : 185);
    if (p.step % 4 === 0) t.x += v;
    else if (p.step % 4 === 1) t.y += v;
    else if (p.step % 4 === 2) t.x -= v;
    else t.y -= v;
    const x = t.x % 1440,
      y = t.y % 1440;
    if ([x >= 960, y >= 960, x <= 480, y <= 480][p.step % 4]) {
      t.x = Math.round(t.x / 480) * 480;
      t.y = Math.round(t.y / 480) * 480;
      p.step++;
      if (k === 10 && p.step >= 4) finish();
    }
    return;
  }
  if (k === 3) {
    if (p.step && near) return finish();
    if (!p.step && d < 65 && !p.drive) {
      if (input.keys.has("KeyE") || input.fire)
        progress += dt * (1 + p.skills[10] * 0.5);
      if (progress >= 1.3) {
        p.drive = true;
        p.fuel = 100;
        p.step++;
        p.heat = 2;
        if (p.job === 15) {
          spawn();
          spawn();
          p.heat = 4;
        }
        target(t.x % 1440 > 720 ? 0 : 1);
      }
    }
    return;
  }
  if ((k === 5 || k === 9) && near) {
    if (++p.step >= (k === 5 ? 3 : 5) + Math.floor(Math.min(p.job, 31) / 10))
      return finish();
    target(
      [1, 3, 2, 0][
        (p.step + (t.x % 1440 === 960 && p.step === 1 ? 1 : 0) - 1) % 4
      ],
    );
    if (dist(p, p.target) < 70) target(3);
    beep(800);
    return;
  }
  if ([2, 6, 8, 11].includes(k)) {
    if (d < 165 && !p.active) {
      p.active = true;
      if (p.job === 2 && p.story === 2 && p.zone === 0) {
        const horizontal = Math.abs(p.y - Math.round(p.y / 480) * 480) < 85;
        for (const [offset, side] of [
          [-176, 0],
          [205, 0],
          [-260, 22],
        ]) {
          const x = p.x + (horizontal ? offset : side),
            y = p.y + (horizontal ? side : offset);
          if (free(x, y))
            mobs.push({
              x,
              y,
              hp: 65,
              fast: offset < 0,
              cop: false,
              cool: 1.55,
            });
          else spawn();
        }
      } else for (let i = 0; i < 3 + p.zone + (k === 8 ? 3 : 0); i++) spawn();
      if (p.job !== 2) {
        for (const offset of [-70, 70])
          obstacles.push({ x: t.x + offset, y: t.y + 36, hp: 85, road: false });
        const chief = mobs.find((m) => !m.cop);
        if (chief && (p.job === 18 || p.job === 19 || p.zone >= 6)) {
          chief.boss = true;
          chief.fast = false;
          chief.hp *= 4;
        }
      }
      if (k === 11) p.heat = 3;
    }
    if (!p.active) return;
    if (k === 6) {
      p.ally -= dt * mobs.filter((m) => !m.cop && dist(m, t) < 130).length * 4;
      if (p.ally <= 0) return fail();
    }
    if (k === 11 || p.job === 12) {
      if (near) progress += dt;
      if (progress > (p.job === 19 ? 10 : 6)) {
        if (p.job === 28) {
          if (!p.step) {
            p.step = 1;
            p.heat = 4;
          }
          if (!p.heat) finish();
        } else if (p.job === 31 && !p.step) {
          p.step = 1;
          target(t.x % 1440 > 720 ? 0 : 1);
          progress = 0;
          toast("Доставьте добычу!");
        } else finish();
      }
    } else if (!mobs.some((m) => !m.cop)) {
      if ([18, 26].includes(p.job) && !p.step) {
        p.step++;
        for (let n = 0; n < 5; n++) spawn();
        toast("Вторая волна!");
      } else finish();
    }
  }
}
export let boost = false,
  slip = 0,
  drift = 0;
export const signal = (x: number, y: number) =>
  (Math.floor(p.clock / 4) + Math.round(x / 480) + Math.round(y / 480)) % 2;
export function tick(dt: number) {
  const minutes = Math.floor((Date.now() - p.time) / 60000);
  if (minutes > 0) {
    if (p.props.includes(4))
      p.goods = Math.min(20, p.goods + Math.min(minutes, 20));
    p.money += income() * Math.min(240, minutes);
    p.time += minutes * 60000;
  }
  if (panel) return;
  for (let i = sparks.length - 1; i >= 0; i--) {
    const o = sparks[i];
    o.y -= dt * 48;
    if ((o.life -= dt) <= 0) sparks.splice(i, 1);
  }
  p.clock += dt;
  if (Math.floor(p.clock / 90) !== Math.floor((p.clock - dt) / 90)) politics();
  assist(dt, mobs, (m) => burst(m, "#5affca"));
  hit -= dt;
  delay -= dt;
  flash -= dt;
  muzzle -= dt;
  if (p.drive && p.fuel < 45 && Math.random() < dt * 12) burst(p, "smoke", 2);
  spawnTimer -= dt;
  const key = (a: string, b: string) =>
    +(input.keys.has(a) || input.keys.has(b));
  let x = input.x + key("KeyD", "ArrowRight") - key("KeyA", "ArrowLeft"),
    y = input.y + key("KeyS", "ArrowDown") - key("KeyW", "ArrowUp");
  if (inside()) {
    walk(x, y, dt);
    if (!p.found.includes(p.room) && Math.hypot(p.rx + 110, p.ry) < 27) {
      p.found.push(p.room);
      if (p.found.length === 6 && !p.cars.includes(58)) {
        p.cars.push(58);
        p.news = "Шесть улик • Hurricane ждёт в гараже";
      }
      p.money += 180;
      p.xp += 25;
      toast("Улика • +$180 • +25 XP");
      beep(820);
      save();
    }
    return;
  }
  const l = Math.hypot(x, y),
    drive = p.drive;
  const skid = drive && input.keys.has("ShiftLeft"),
    type = chassis(p.car);
  const grip =
    [10, 14, 12, 8, 10, 11, 8, 6, 9, 13][type] +
    part(4) +
    part(5) * 0.8 -
    (weather() === 1 ? 1.4 : 0);
  boost = drive && !skid && l > 0.1 && input.keys.has("KeyN") && p.tank > 1;
  p.tank = clamp(
    p.tank + dt * (boost ? -36 + part(6) * 5 : p.talents[0] === 1 ? 17 : 8),
    0,
    100,
  );
  slip *= Math.exp(-dt * (skid ? 2 : grip));
  if (l > 0.1) {
    const diff = Math.atan2(y, x) - p.a;
    if (skid && speed > 95)
      slip = clamp(slip + Math.sin(diff) * dt * 6, -1.28, 1.28);
    p.a +=
      Math.atan2(Math.sin(diff), Math.cos(diff)) *
      Math.min(1, dt * (drive ? (skid ? 17 : grip) : 40));
  }
  speed +=
    ((l > 0.1
      ? (drive
          ? topSpeed() * (boost ? 1.48 + part(1) * 0.04 : skid ? 0.64 : 1)
          : 155 + p.skills[2] * 18) * Math.min(1, l)
      : 0) -
      speed) *
    Math.min(
      1,
      dt *
        (l <= 0.1
          ? 15 + part(3) * 2
          : drive
            ? 5 + p.skills[1] + (type % 4) + part(2) * 1.5
            : 22),
    );
  const old = { x: p.x, y: p.y };
  if (drive && speed > 100 && (skid || Math.abs(slip) > 0.2)) {
    burst(p, "tyre", 1, p.a);
    if (Math.random() < dt * 14) burst(p, "smoke", 3);
    if (Math.abs(slip) > 0.3)
      drift += dt * speed * Math.abs(slip) * (p.talents[0] === 2 ? 2 : 1);
  }
  move(p, Math.cos(p.a - slip) * speed * dt, Math.sin(p.a - slip) * speed * dt);
  p.miles += dist(old, p) / 10;
  if (speed > 175 && dist(old, p) < dt * 20 && drive) {
    speed = 0;
    hurt(5);
    if (p.wins >= 2) p.heat += 0.32;
  }
  frameIndex++;
  for (const list of buckets.values()) list.length = 0;
  for (const a of traffic) {
    const cell = Math.floor(a.x / 480) + 9 * Math.floor(a.y / 480);
    if (!buckets.has(cell)) buckets.set(cell, []);
    buckets.get(cell)!.push(a);
    const k = a.v ? "y" : "x",
      max = a.v ? 5760 : 4320;
    const offscreen = Math.abs(a.x - p.x) > 1150 || Math.abs(a.y - p.y) > 1050;
    if (offscreen && (frameIndex + a.id) % 4 !== 0) continue;
    const toLight = (Math.round(a[k] / 480) * 480 - a[k]) * a.sign;
    if (!a.ped && toLight > 90 && toLight < 110 && signal(a.x, a.y) !== a.v)
      continue;
    const pace = a.ped ? (hour() < 6 ? 14 : 38) : 100 + (a.id % 4) * 5;
    a[k] = (a[k] + dt * (offscreen ? 4 : 1) * pace * a.sign + max) % max;
    if (offscreen) continue;
    if (!a.ped && drive && speed > 125 && dist(a, p) < (p.wins < 2 ? 24 : 35)) {
      hurt(7);
      speed = p.wins < 2 ? speed * 0.8 : 60;
      if (p.wins >= 2) p.heat += 0.55;
    }
  }
  if (!p.heat) p.hp = Math.min(100 + p.skills[3] * 25, p.hp + dt * 1.6);
  const wanted = p.heat > 0;
  p.heat = clamp(
    p.heat -
      dt *
        (0.09 +
          p.skills[6] * 0.025 +
          (p.drive ? 0 : 0.08) +
          (speed > 240 ? 0.08 : 0)),
    0,
    6,
  );
  if (wanted && !p.heat && p.job !== 4) pop(p, "Розыск снят");
  siren -= dt;
  if (p.heat > 3 && siren <= 0) {
    siren = 5;
    const x = Math.round(p.x / 480) * 480,
      y = Math.round(p.y / 480) * 480;
    if (free(x, y)) {
      obstacles.push({ x, y, hp: 125, road: true });
      if (obstacles.length > 6) obstacles.shift();
    }
  }
  if (p.heat > 4) {
    const a = p.clock * 1.2;
    heli = { x: p.x + Math.sin(a) * 164, y: p.y + Math.cos(a) * 164 };
    if (Math.floor(p.clock * 1.1) !== Math.floor((p.clock - dt) * 1.1))
      shoot(heli, p, true);
  }
  for (const o of [...obstacles]) {
    if (o.hp <= 0 || (o.road && !p.heat)) {
      obstacles.splice(obstacles.indexOf(o), 1);
      continue;
    }
    if (dist(o, p) < 34 && drive && speed > 115) {
      o.hp = 0;
      burst(o, "#ffb942", 21);
      speed *= 0.48;
      hurt(9);
    }
  }
  if (
    p.heat > 0.1 &&
    spawnTimer < 0 &&
    mobs.filter((m) => m.cop).length < Math.ceil(p.heat)
  ) {
    spawn(true);
    spawnTimer = 2.4 - p.heat * 0.27;
  }
  if (
    (input.fire || input.keys.has("Space")) &&
    delay <= 0 &&
    !(kind() === 3 && !p.drive && dist(p, p.target) < 65)
  ) {
    const m = mobs.slice().sort((a, b) => dist(p, a) - dist(p, b))[0];
    if (m && dist(m, p) < 60) {
      m.hp -= 55;
      delay = 0.28;
      beep(130);
    } else if (p.ammo) {
      const manual = Math.hypot(aimStick.x, aimStick.y) > 12;
      const angle = manual ? Math.atan2(aimStick.y, aimStick.x) : p.a;
      const lock =
        m &&
        p.aim > 0 &&
        dist(m, p) < 135 + p.aim * 2.15 + p.skills[4] * 40 &&
        (!manual ||
          Math.cos(angle - Math.atan2(m.y - p.y, m.x - p.x)) > 1 - p.aim / 420);
      shoot(
        p,
        lock ? m : { x: p.x + Math.cos(angle), y: p.y + Math.sin(angle) },
      );
      p.ammo--;
      beep(190, 0.08);
      delay = 0.22 - (p.gun % 4) * 0.035;
      p.heat += 0.15;
      if (--mag <= 0) {
        mag = 12;
        delay = 1.2 - p.skills[5] * 0.2;
      }
    }
  }
  for (const m of [...mobs]) {
    const d = dist(m, p);
    if (m.hp <= 0 || (m.cop && (!p.heat || d > 650))) {
      mobs.splice(mobs.indexOf(m), 1);
      if (m.hp <= 0) {
        pop(m, "+$40");
        if (p.talents[1] === 2) p.armor = Math.min(100, p.armor + 8);
        p.money += 40;
        p.kills++;
        p.ammo += 4;
        beep(640);
      }
      continue;
    }
    const aim = kind() === 6 && !m.cop ? p.target : p,
      r = dist(m, aim) || 1;
    const v = dt * (m.fast ? 122 : 82) * (m.cop ? 1 + p.heat * 0.16 : 1);
    if (r > (m.fast ? 24 : 115)) {
      const ox = m.x,
        oy = m.y;
      move(m, ((aim.x - m.x) * v) / r, ((aim.y - m.y) * v) / r);
      if (dist(m, { x: ox, y: oy }) < v * 0.22) {
        const toRoad = (n: number) =>
          Math.sign(Math.round(n / 480) * 480 - n) * v;
        move(m, toRoad(m.x), toRoad(m.y));
      }
    }
    if (d < 36) {
      if (drive && speed > 120) {
        m.hp = m.boss ? m.hp - 18 : 0;
        p.heat += 0.45;
      } else hurt(8);
    }
    if ((m.cool -= dt) < 0 && d < 300 && !m.fast) {
      shoot(m, p, true);
      m.cool = m.boss ? 0.52 : m.cop ? 1.5 - p.heat * 0.14 : 1.35;
    }
  }
  for (const b of [...shots]) {
    b.x += b.dx * dt;
    b.y += b.dy * dt;
    b.life -= dt;
    const obstacle = obstacles.find((o) => dist(o, b) < 24);
    if (obstacle) {
      obstacle.hp -= b.dmg;
      burst(b, "#ffc450", 6);
      b.life = 0;
    } else if (b.enemy) {
      if (dist(b, p) < (drive ? 26 : 16)) {
        hurt(10);
        b.life = 0;
      }
    } else
      for (const m of mobs)
        if (dist(b, m) < 21) {
          burst(m, "#ff5d83");
          m.hp -= b.dmg;
          if (m.hp > 0) pop(m, "−" + b.dmg);
          b.life = 0;
          break;
        }
    if (b.life <= 0 || !free(b.x, b.y)) shots.splice(shots.indexOf(b), 1);
  }
  if (p.wins >= 2 && (eventTimer -= dt) < 0) {
    eventTimer = 25;
    const type = Math.floor(Math.random() * 9),
      z = district(p.x, p.y);
    event = {
      x: clamp(
        Math.round(p.x / 480) * 480,
        480 + (z % 3) * 1440,
        960 + (z % 3) * 1440,
      ),
      y:
        clamp(
          Math.round(p.y / 480) * 480,
          480 + Math.floor(z / 3) * 1440,
          960 + Math.floor(z / 3) * 1440,
        ) + 120,
      name:
        gangs[z] +
        " • " +
        [
          "Тайник",
          "Аптечка",
          "Броня",
          "Патроны",
          "Ремонт",
          "Взятка",
          "Бриллиант",
          "Засада",
          "Информатор",
        ][type],
      type,
      ttl: 20,
      z,
    };
    toast(event.name);
  }
  if (event) {
    if (dist(event, p) < 40) {
      const i = event.type;
      [
        () => (p.money += 150),
        () => (p.hp = 100 + p.skills[3] * 25),
        () => (p.armor = 100),
        () => (p.ammo += 80),
        () => (p.fuel = 100),
        () => (p.heat = 0),
        () => {
          p.money += 900;
          p.loot++;
        },
        () => {
          spawn();
          spawn();
          p.money += 300;
        },
        () => (p.xp += 40),
      ][i]();
      const bonus = event.z % 6;
      if (bonus === 0) p.ammo += 10;
      if (bonus === 1) p.goods = Math.min(20, p.goods + 2);
      if (bonus === 2) p.armor = Math.min(100, p.armor + 20);
      if (bonus === 3) p.money += 200;
      if (bonus === 4) p.xp += 35;
      if (bonus === 5) {
        p.loot++;
        p.heat += 1;
      }
      toast(
        event.name +
          " ✓ " +
          [
            "+10 патр.",
            "+2 товара",
            "+20 брони",
            "+$200",
            "+35 XP",
            "+1 алмаз",
          ][bonus],
      );
      beep(930);
      event = null;
    } else if ((event.ttl -= dt) < 0) event = null;
  }
  mission(dt);
}
