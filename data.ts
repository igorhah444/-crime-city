export const zones = [
  "Саут-Бич",
  "Докленд",
  "Чайна-таун",
  "Мидтаун",
  "Сансет",
  "Голд-Хилл",
];
export const gangs = ["Кобры", "Синдикат", "Лотос", "Тени", "Акулы", "Корона"];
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
export const cars =
  "Comet Pico Sprint Bison Arrow Drift Lynx Titan Flash Cobra Pulse Rally Inferno Storm Viper Atlas Phantom Bullet Nova Rhino Mirage Jet Diablo Baron Eclipse".split(
    " ",
  );
export const guns =
  "Искра Блиц Гром Рой Пульсар Луч Шторм Факел Колибри Буря Вулкан Скат Молния Оса Орбита Тайфун Кварц Лазер Разряд Зенит".split(
    " ",
  );
export const properties =
  "Гараж|Квартира|Мастерская|Магазин|Склад|Клуб|Автосалон|Офис|Подполье|Отель|Супермаркет|Верфь|Казино|Банк|Башня".split(
    "|",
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
export const fresh = () => ({
  schema: 2,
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
  if (v.clean === undefined) v.clean = false;
  if (v.schema == null) {
    for (const k of [
      "schema",
      "quality",
      "shake",
      "lefty",
      "scale",
      "opacity",
      "sensitivity",
      "aim",
      "musicVol",
      "sfxVol",
    ])
      v[k] = base[k as keyof typeof base];
  }
  if (
    v.schema !== 2 ||
    v.money < 0 ||
    v.xp < 0 ||
    v.quality < 0 ||
    v.quality > 2 ||
    !Number.isInteger(v.quality) ||
    v.scale < 70 ||
    v.scale > 130 ||
    v.story < 0 ||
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
        p.y < 2880,
    ) ||
    !cars[v.car] ||
    !guns[v.gun] ||
    !zones[v.zone] ||
    (v.job !== -1 && !jobs[v.job])
  )
    throw Error();
  return v as ReturnType<typeof fresh>;
}
export let storageWarning = "";
export function restore(store: Storage) {
  for (const key of ["city2", "city2_prev", "city"]) {
    const raw = store.getItem(key);
    if (!raw) continue;
    try {
      const data = parse(raw);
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
export function save() {
  try {
    const next = JSON.stringify(p);
    parse(next);
    const old = localStorage.city2;
    if (old === next) return true;
    if (old) {
      let valid = false;
      try {
        parse(old);
        valid = true;
      } catch {}
      if (valid) localStorage.city2_prev = old;
    }
    localStorage.city2 = next;
    return true;
  } catch {
    storageWarning = "Не удалось сохранить игру";
    return false;
  }
}
export const level = () => 1 + Math.floor(p.xp / 100),
  unlocked = () => Math.min(5, Math.floor((level() - 1) / 3));
export const income = () =>
  Math.round(
    (p.props.reduce((a, b) => a + 10 + 6 * b, 0) +
      p.control.filter((v) => v >= 100).length * 100) *
      (1 + p.skills[8] * 0.25),
  );
export const capacity = () => [3, 1, 2, 6][p.car % 4];
export const reward = (job = p.job, z = p.zone) =>
  Math.round(
    (420 + z * 260 + job * 22 + capacity() * 25) *
      (1 + p.skills[7] * 0.1 + p.control[z] / 500 + p.respect[z] / 1000),
  );
export const price = (n: number) =>
  Math.round(n * (1 - p.skills[9] * 0.07 - (p.props.includes(3) ? 0.1 : 0)));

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
  300 + i * 6 + p.tune * 18 + [0, 35, 60, -20][i % 4];
