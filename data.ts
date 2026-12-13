import { sequel } from "./story";
export const zones = [
  "Саут-Бич",
  "Докленд",
  "Чайна-таун",
  "Мидтаун",
  "Сансет",
  "Голд-Хилл",
  "Старый город",
  "Заводы",
  "Сити",
  "Неон-стрит",
  "Аэропорт",
  "Пустошь",
];
export const gangs = [
  "Кобры",
  "Синдикат",
  "Лотос",
  "Тени",
  "Акулы",
  "Корона",
  "Вороны",
  "Искра",
  "Синдикат",
  "Тени",
  "Акулы",
  "Вороны",
];
export const names =
  "Мия Рико Бруно Луна Макс Тони Ника Фокс Рэй Джей Сэм Кит Ирис Лео Зои Ден Руби Винс Эва Босс".split(
    " ",
  );
export const lines = [
  "Пакет у отеля. Если справишься, дам тебе номер Рико.",
  "Я ставил на тебя. Догони этого лихача, пока он не ушёл.",
  "У нас гости. Покажи, кто здесь главный.",
  "Доки зовут. Мне нужны колёса без лишних вопросов.",
  "Бруно продал маршрут полиции. Уходи!",
  "Выбирай, с кем пойдёшь дальше. Второй шанс я даю редко.",
  "Наш человек на улице. Продержитесь до рассвета.",
  "Они везут список всех наших. Перехвати груз.",
  "У Бруно на складе целое состояние.",
  "Корона объявила гонку. Победа откроет нам двери.",
  "Бруно исчез. Остался только его конвой.",
  "Ставка растёт. Забери кассу клуба.",
  "Мы можем отнять у них квартал. Начни с площади.",
  "Курьер Короны готов сдать босса. Прикрой его.",
  "Они вышли на наш след. Сбрось хвост.",
  "В этой машине спрятан ключ от банка.",
  "Успей к хранилищу до смены охраны.",
  "Золото уже в пути. Не упусти его.",
  "Бруно вернулся с охраной. Это последняя встреча.",
  "Хочешь моё место? Забирай весь город!",
];
export const jobs =
  "Первая доставка|По пятам|Стычка|Чужие ключи|Сбросить хвост|Ночной спринт|Телохранитель|Редкий груз|Штурм склада|Кольцевая гонка|Эскорт|Налёт на клуб|Захват улицы|Свидетель|Облава|Угон люкс|Экспресс|Золотой рейс|Месть|Смена власти|Такси|Фотофиниш|Зачистка порта|Бронированный заказ|Последний шанс|Дрифт-тур|Блокада|Контрабанда|Банк|Марафон|Кортеж|Джекпот".split(
    "|",
  );
for (const [contact, title, , , line] of sequel) {
  names.push(names[contact]);
  lines.push(line);
  jobs.push(title);
}
jobs.push("След на карте");
export const cars =
  "Comet Pico Sprint Bison Arrow Drift Lynx Titan Flash Cobra Pulse Rally Inferno Storm Viper Atlas Phantom Bullet Nova Rhino Mirage Jet Diablo Baron Eclipse".split(
    " ",
  );
cars.push(
  ..."Vega Nimbus Fang Condor Quartz Rook Nova-X Jade Flint Racer Coast Comet-GT Nebula Crux Baylander Toro Vulcan Raptor Opal Ark Mantis Taxi-77 Zeus Vortex Solar Moka Boxer Breeze Cobra-R King Bolt Pearl Sting Hurricane Apex".split(
    " ",
  ),
);
export const classes = [
  "Компакт",
  "Мото",
  "Спорт",
  "Внедорожник",
  "Седан",
  "Суперкар",
  "Фургон",
  "Грузовик",
  "Ретро",
  "Коллекция",
];
export const chassis = (i: number) => (i < 25 ? i % 4 : i % 10);
export const parts = [
  "Мотор",
  "Турбо",
  "Передачи",
  "Тормоза",
  "Подвеска",
  "Шины",
  "Нитро",
  "Защита",
  "Диски",
  "Тонировка",
  "Неон",
  "Обвес",
];
export const guns =
  "Искра Блиц Гром Рой Пульсар Луч Шторм Факел Колибри Буря Вулкан Скат Молния Оса Орбита Тайфун Кварц Лазер Разряд Зенит".split(
    " ",
  );
guns.push(
  ..."Эхо Дельта Спектр Радуга Метеор Полюс Квазар Альфа Солнце Каскад Луна Оникс Азимут Бета Призма Тень Драйв Атом Пиксель Сияние".split(
    " ",
  ),
);
export const properties =
  "Гараж|Квартира|Мастерская|Магазин|Склад|Клуб|Автосалон|Офис|Подполье|Отель|Супермаркет|Верфь|Казино|Банк|Башня".split(
    "|",
  );
properties.push(
  ..."Кафе|Прачечная|Галерея|Пиццерия|Бар|Радио|Сервис|Стадион|Аптека|Ломбард|Кинотеатр|Барбершоп|Курорт|Причал|Студия|Шоурум|Неон-бар|Сеть такси|Пекарня|Трасса|Лаунж|Терминал|Небоскрёб|Фонд|Остров".split(
    "|",
  ),
);
export const perks =
  "Урон|Разгон|Бег|Здоровье|Дальность захвата|Перезарядка|Скрытность|Авторитет|Доход|Скидка|Угон".split(
    "|",
  );
export const colors = ["#ffcf29", "#ff426a", "#51eddf", "#ad80ff", "#e1e9ff"];
export const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));
export const district = (x: number, y: number) =>
  Math.floor(x / 1440) + 3 * Math.floor(y / 1440);
export type Point = { x: number; y: number };
export const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
function guildArray() {
  return Array(8).fill(0) as number[];
}
export const fresh = () => ({
  schema: 2,
  talents: [0, 0, 0, 0],
  bank: 0,
  shirt: 0,
  radio: 0,
  seed: 0,
  room: -1,
  rx: 0,
  ry: 0,
  found: [] as number[],
  phase: 0,
  route: 0,
  ending: "",
  team: "",
  emblem: 0,
  hue: 0,
  home: 0,
  escort: -1,
  news: "Открыт чемпионат районов",
  members: guildArray(),
  gear: guildArray(),
  loyal: guildArray(),
  tasks: guildArray(),
  owners: gangs.map((g) => gangs.indexOf(g)),
  invest: properties.map(() => 0),
  race: -1,
  raceTime: 0,
  slide: 0,
  medals: 0,
  records: Array(84).fill(0) as number[],
  mods: Array(40).fill(0) as number[],
  clock: 0,
  tank: 100,
  upgrades: Array(60 * parts.length).fill(0) as number[],
  quality: 2,
  shake: 40,
  lefty: false,
  scale: 100,
  opacity: 92,
  sensitivity: 100,
  aim: 85,
  musicVol: 65,
  sfxVol: 80,
  x: 480,
  y: 636,
  a: -Math.PI / 2,
  drive: true,
  park: { x: 480, y: 636 },
  hp: 100,
  armor: 25,
  fuel: 100,
  ammo: 120,
  money: 250,
  xp: 0,
  rep: 0,
  story: 0,
  side: "",
  goods: 0,
  clean: true,
  wins: 0,
  kills: 0,
  loot: 0,
  miles: 0,
  car: 0,
  gun: 0,
  paint: 0,
  tune: 0,
  cars: [0],
  guns: [0],
  props: [] as number[],
  skills: perks.map(() => 0),
  respect: zones.map(() => 0),
  control: zones.map(() => 0),
  heat: 0,
  music: true,
  sound: true,
  time: Date.now(),
  job: 0,
  zone: 0,
  step: 0,
  target: { x: 480, y: 465 },
  left: 60,
  active: false,
  ally: 100,
  done: [] as number[],
});
export function parse(raw: string) {
  const v = JSON.parse(raw),
    base = fresh();
  if (v.schema === 2 && v.talents === undefined) v.talents = base.talents;
  if (v.clean === undefined) v.clean = false;
  if (v.schema == null) {
    for (const k of ["respect", "control"])
      if (v[k]?.length === 6) v[k].push(0, 0, 0, 0, 0, 0);
    for (const k of Object.keys(base) as (keyof typeof base)[]) {
      if (k === "x") break;
      v[k] = base[k];
    }
  }
  if (
    v.schema !== 2 ||
    v.bank < 0 ||
    v.clock < 0 ||
    v.escort < -1 ||
    v.escort > 7 ||
    !Number.isInteger(v.room) ||
    !Number.isInteger(v.phase) ||
    (v.race >= 0 && (v.job !== 9 || v.step > 8)) ||
    v.race < -1 ||
    v.race > 6 ||
    !Number.isInteger(v.race) ||
    v.cars.some?.((i: number) => !cars[i]) ||
    v.guns.some?.((i: number) => !guns[i]) ||
    v.money < 0 ||
    v.xp < 0 ||
    v.quality < 0 ||
    v.quality > 2 ||
    !Number.isInteger(v.quality) ||
    v.scale < 70 ||
    v.scale > 130 ||
    v.story < 0 ||
    v.story > 50 ||
    v.room < -1 ||
    v.room > 107 ||
    v.phase < 0 ||
    v.phase > 1 ||
    !Number.isInteger(v.story)
  )
    throw Error("save");
  for (const [k, val] of Object.entries(base)) {
    const a = v[k];
    if (
      typeof a !== typeof val ||
      (typeof val === "number" && !Number.isFinite(a)) ||
      (Array.isArray(val) &&
        (!Array.isArray(a) ||
          a.some((n) => !Number.isInteger(n) || n < 0) ||
          (val.length > 1 && a.length !== val.length)))
    )
      throw Error();
  }
  if (
    ![v, v.target, v.park].every(
      (p) =>
        Number.isFinite(p?.x) &&
        Number.isFinite(p.y) &&
        p.x >= 0 &&
        p.x < 4320 &&
        p.y >= 0 &&
        p.y < 5760,
    ) ||
    v.skills.some((n: number) => n > 4) ||
    v.upgrades.some((n: number) => n > 3) ||
    !v.cars.includes(v.car) ||
    !v.guns.includes(v.gun) ||
    v.props.some((i: number) => !properties[i]) ||
    v.radio < 0 ||
    v.radio > 4 ||
    !Number.isInteger(v.radio) ||
    v.step < 0 ||
    !cars[v.car] ||
    !guns[v.gun] ||
    !zones[v.zone] ||
    (v.job !== -1 && !jobs[v.job])
  )
    throw Error();
  return Object.fromEntries(
    Object.keys(base).map((k) => [k, v[k]]),
  ) as ReturnType<typeof fresh>;
}
export let storageWarning = "";
export function restore(store: Storage) {
  for (const key of store.getItem("underworldSlot") === "plus"
    ? ["city2_plus", "city2_plus_prev", "city2", "city2_prev", "city"]
    : ["city2", "city2_prev", "city", "city_v1_backup"]) {
    const raw = store.getItem(key);
    if (!raw) continue;
    try {
      const data = parse(raw);
      if (!key.includes("plus") && store.getItem("underworldSlot") === "plus")
        store.removeItem("underworldSlot");
      if (key === "city" && !store.getItem("city_v1_backup"))
        store.setItem("city_v1_backup", raw);
      return data;
    } catch {
      if (!store.getItem(key + "_damaged"))
        store.setItem(key + "_damaged", raw);
      storageWarning = "Повреждённые данные сохранены отдельно";
    }
  }
  return fresh();
}
export const p = (() => {
  try {
    return restore(localStorage);
  } catch {
    storageWarning = "Хранилище недоступно";
    return fresh();
  }
})();
const currentSlot = prestige();
export function save() {
  try {
    const next = JSON.stringify(p);
    parse(next);
    const key = currentSlot ? "city2_plus" : "city2";
    const old = localStorage[key];
    if (old === next) return true;
    if (old) {
      let valid = false;
      try {
        parse(old);
        valid = true;
      } catch {}
      if (valid) localStorage[key + "_prev"] = old;
    }
    localStorage[key] = next;
    return true;
  } catch {
    storageWarning = "Не удалось сохранить игру";
    return false;
  }
}
export const level = () => Math.min(100, 1 + Math.floor(p.xp / 100)),
  unlocked = () => Math.min(11, Math.floor((level() - 1) / 3));
export const income = () =>
  Math.round(
    (p.props.reduce((a, b) => a + profit(b), 0) +
      p.control.filter((v) => v >= 100).length * 100) *
      (1 + p.skills[8] * 0.25 + (p.talents[2] === 1 ? 0.4 : 0)),
  );
export const capacity = (i = p.car) =>
  [3, 1, 2, 6, 4, 2, 8, 12, 4, 3][chassis(i)];
export const reward = (job = p.job, z = p.zone) =>
  Math.round(
    (420 +
      z * 260 +
      (job === 62 ? (p.seed % 5) * 140 + 180 : job * 22) +
      capacity() * 25) *
      (1 + p.skills[7] * 0.1 + p.control[z] / 500 + p.respect[z] / 1000),
  );
export const price = (n: number) =>
  Math.round(
    n *
      (1 -
        p.skills[9] * 0.07 -
        (p.talents[2] === 2 ? 0.14 : 0) -
        (p.props.includes(3) ? 0.1 : 0)),
  );

export const carCost = (i: number) => price(i === 2 ? 675 : 460 + i * i * 92);
export const gunCost = (i: number) => price(180 + i * i * 50);
export function equipCar(i: number) {
  if (!p.cars.includes(i)) p.cars.push(i);
  p.car = i;
  p.paint = i % 5;
  p.drive = true;
  p.fuel = 100;
}
export function equipGun(i: number) {
  if (!p.guns.includes(i)) p.guns.push(i);
  p.gun = i;
}
export const topSpeed = (i = p.car) =>
  300 +
  i * 5 +
  Math.min(i, 24) +
  p.tune * 18 +
  [0, 35, 60, -20, 10, 110, -32, -86, 5, 85][chassis(i)] +
  part(0, i) * 24 +
  part(1, i) * 12;
export const part = (n: number, i = p.car) => p.upgrades[i * parts.length + n];
export const hour = () => Math.floor((21 + p.clock / 20) % 24);
export const weather = () => [0, 1, 0, 2, 1, 0][Math.floor(p.clock / 55) % 6];
export function parkBlock(i: number, j: number) {
  return (i % 3 === 2 && j % 3 === 1) || (j >= 6 && i % 3 === 0 && j % 3 === 0);
}

export const market = () => [1, 1.3, 1, 0.85][Math.floor(p.clock / 90) % 4];
export function profit(i: number) {
  return Math.round(
    (10 + 6 * i) * (1 + 0.45 * p.invest[i]) * market() - p.invest[i] * 2,
  );
}

export function prestige() {
  try {
    return localStorage.underworldSlot === "plus";
  } catch {
    return false;
  }
}
export function switchCareer(start: number) {
  if (!save()) return;
  try {
    if (prestige()) localStorage.removeItem("underworldSlot");
    else {
      if (p.story < 50) return;
      if (!localStorage.city2_plus) {
        const next = fresh();
        next.money = start === 0 ? 250 : 2500;
        if (start === 0) {
          next.cars.push(2);
          next.car = 2;
          next.paint = 2;
        }
        next.xp = 500;
        next.rep = 100;
        localStorage.city2_plus = JSON.stringify(next);
      }
      localStorage.underworldSlot = "plus";
    }
    location.reload();
  } catch {
    storageWarning = "Не удалось сменить карьеру";
  }
}
