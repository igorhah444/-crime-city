import { prestige, switchCareer } from "./data";
import { Phone } from "./Phone";
import {
  enter,
  inside,
  service,
  counter,
  nearDoor,
  venues,
  venue,
} from "./rooms";
import { acts, storyZone, storyJob } from "./story";
import { CrewPage } from "./CrewPage";
import { owner } from "./crew";
import { profit, market } from "./data";
import { series, lengths, limits, locked, payout } from "./racing";
import { parts, part, classes, chassis, capacity, hour, weather } from "./data";
import { preview } from "./draw";
import React from "react";
import { createRoot } from "react-dom/client";
import {
  Heart,
  Shield,
  CarFront,
  Crosshair,
  LogOut,
  BriefcaseBusiness,
  Backpack,
  Menu,
  MapPin,
  X,
  Star,
  ChevronsUp,
  Package,
  Settings,
  Store,
  Trophy,
  Plus,
  Hand,
  ChevronRight,
} from "lucide-react";
import * as g from "./engine";
import { draw } from "./draw";
import {
  p,
  parse,
  storageWarning,
  save,
  level,
  unlocked,
  price,
  colors,
  perks,
  properties,
  income,
  cars,
  guns,
  gangs,
  zones,
  names,
  lines,
  jobs,
  reward,
  carCost,
  gunCost,
  equipCar,
  equipGun,
  topSpeed,
  district,
  dist,
} from "./data";
import "./style.css";
let zone = p.zone,
  tab = "Магазин",
  stick = -1,
  fire = -1,
  origin = [0, 0];
const input = g.input;
const titles = [
  "Контракты",
  "Гараж",
  "Арсенал",
  "Навыки",
  "Бизнес",
  "Награды",
  "Карта",
  "Настройки",
];
const icons = [
  BriefcaseBusiness,
  CarFront,
  Backpack,
  ChevronsUp,
  Store,
  Trophy,
  MapPin,
  Settings,
];
const open = (s: string) => {
  zone = district(p.x, p.y);
  g.menu(s);
};
function buy(cost: number, fn: () => void) {
  if (cost > p.money) return g.toast("Недостаточно денег");
  p.money -= cost;
  fn();
  save();
  g.beep(850);
}
function Row({
  title,
  info = "",
  cost = 0,
  action = "",
  fn,
  locked = false,
  icon,
}: any) {
  return (
    <section>
      {icon}
      <div>
        <b>{title}</b>
        <small>{info}</small>
      </div>
      {fn && (
        <button disabled={locked} onClick={() => buy(cost, fn)}>
          {action || "$" + cost}
        </button>
      )}
    </section>
  );
}
function Results() {
  const { job, cash, xp, bonus, up } = g.result;
  const { j, z } = g.next();
  const fast = [1, 5, 7, 9, 10].includes(j);
  const index = 2;
  const offer = fast
    ? p.car < index && !p.cars.includes(index)
    : p.gun < index && !p.guns.includes(index);
  const cost = fast ? carCost(index) : gunCost(index);
  const free = level() - 1 - p.skills.reduce((a, b) => a + b, 0);
  const skill = fast ? 1 : 0;
  const story = j === storyJob(p.story) && p.story < 50;
  return (
    <aside>
      <article className="results">
        <header>
          <Trophy color="#ffcf39" />
          <b>{g.result.race >= 0 ? series[g.result.race] : jobs[job]} ✓</b>
          <button aria-label="В город" onClick={() => g.menu()}>
            <X />
          </button>
        </header>
        <div className="payout">
          <strong>+${cash}</strong>
          <b>+{xp} XP</b>
        </div>
        <small>
          {bonus
            ? "Без урона • бонус $" + bonus + " включён"
            : "Без урона можно заработать на 20% больше"}
        </small>
        <div className="xpbar">
          <i style={{ width: (p.xp % 100) + "%" }} />
        </div>
        <small>
          {up ? "Новый уровень! " : ""}Ур. {level()} • {100 - (p.xp % 100)} XP
          до следующего
        </small>
        {offer && (
          <button
            className="offer"
            disabled={p.money < cost}
            onClick={() => {
              if (fast ? p.cars.includes(index) : p.guns.includes(index))
                return;
              buy(cost, () => (fast ? equipCar(index) : equipGun(index)));
            }}
          >
            {fast ? <CarFront /> : <Crosshair />}
            <div>
              {fast ? "Спорткар " + cars[index] : guns[index]}
              <small>
                {fast
                  ? Math.round(topSpeed() * 0.4) +
                    " → " +
                    Math.round(topSpeed(index) * 0.4) +
                    " км/ч"
                  : "Темп огня ↑ • урон " +
                    (24 + p.gun * 2 + p.skills[0] * 7) +
                    " → " +
                    (28 + p.skills[0] * 7)}
              </small>
            </div>
            <b>Купить ${cost}</b>
          </button>
        )}
        {!offer &&
          p.wins >= 3 &&
          p.tune < 8 &&
          p.money >= price(320 * (1 + p.tune)) && (
            <button
              className="offer"
              onClick={() => {
                if (p.tune < 8) buy(price(320 * (1 + p.tune)), () => p.tune++);
              }}
            >
              <CarFront />
              <div>
                Тюнинг {p.tune + 1}/8<small>+7 км/ч и прочность</small>
              </div>
              <b>Купить ${price(320 * (1 + p.tune))}</b>
            </button>
          )}
        {free > 0 && p.skills[skill] < 4 && (
          <button
            className="offer"
            onClick={() => {
              if (
                level() - 1 > p.skills.reduce((a, b) => a + b, 0) &&
                p.skills[skill] < 4
              ) {
                p.skills[skill]++;
                g.beep(790);
                save();
              }
            }}
          >
            <ChevronsUp />
            {fast ? "Разгон +1" : "Урон +7"}
            <b>1 очко</b>
          </button>
        )}
        <p>
          Баланс ${p.money} • {cars[p.car]} • {guns[p.gun]}
        </p>
        <div className="next">
          <small>
            {story ? names[p.story] + " • " : ""}
            {zones[z]} • от ${reward(j, z)}
          </small>
          <b>{jobs[j]}</b>
          <p>{story ? lines[p.story] : g.rules[j]}</p>
          <button onClick={() => g.start(j, z, true)}>
            Начать <ChevronRight />
          </button>
        </div>
        <button className="other" onClick={() => open("Контракты")}>
          Другие контракты
        </button>
      </article>
    </aside>
  );
}
function MenuPage() {
  const m = g.panel;
  const chapter = storyZone(p.story);
  const pts = level() - 1 - p.skills.reduce((a, b) => a + b, 0);
  const achievements = [
    p.wins,
    p.kills,
    p.cars.length,
    p.guns.length,
    p.props.length,
    p.story,
    p.loot,
    Math.floor(p.miles),
    p.rep,
    p.control.filter((x) => x >= 100).length,
  ];
  return (
    <aside>
      <article>
        <header>
          <h2>{m}</h2>
          <strong>${p.money}</strong>
          <button onClick={() => g.menu()}>
            <X />
          </button>
        </header>
        <Phone name={m} open={open} />
        {m === "Выбор" && (
          <>
            <div className="wheel">
              {p.guns.slice(-8).map((id, i) => (
                <button
                  key={id}
                  style={{
                    left:
                      50 +
                      36 *
                        Math.sin(
                          (i * 2 * Math.PI) / Math.min(8, p.guns.length),
                        ) +
                      "%",
                    top:
                      50 -
                      36 *
                        Math.cos(
                          (i * 2 * Math.PI) / Math.min(8, p.guns.length),
                        ) +
                      "%",
                  }}
                  onClick={() => {
                    p.gun = id;
                    g.menu();
                  }}
                >
                  {guns[id]}
                </button>
              ))}
              <button
                style={{ left: "50%", top: "50%" }}
                onClick={() => {
                  g.reload();
                  g.menu();
                }}
              >
                ↻ {g.mag}/12
              </button>
            </div>
            <button className="back" onClick={() => open("Арсенал")}>
              Весь арсенал
            </button>
          </>
        )}
        {m === "Команда" && <CrewPage />}
        {m === "Меню" && (
          <>
            <h1>
              CRIME <em>CITY</em>
              <small>2.0 • THE UNDERWORLD UPDATE</small>
            </h1>
            <p>
              Ур. {level()} • {p.xp} XP • Репутация {p.rep} •{" "}
              {p.control.every((x) => x >= 100)
                ? "Король города"
                : p.props.length
                  ? "Владелец"
                  : p.rep >= 100
                    ? "Авторитет"
                    : "Курьер"}
            </p>
            <nav>
              <button onClick={() => open("Телефон")}>Телефон</button>
              <button onClick={() => open("Команда")}>♛ Команда</button>
              {titles.map((s, i) => {
                const Icon = icons[i];
                return (
                  <button key={s} onClick={() => open(s)}>
                    <Icon />
                    {s}
                  </button>
                );
              })}
            </nav>
            <p>
              WASD / стрелки — движение, E — машина, пробел — автоогонь или удар
              вблизи. M — карта, Esc — пауза. На телефоне удерживайте прицел для
              огня или угона. Shift — ручник, N — нитро, R — перезарядка. Для
              наведения тяните прицел. Коснитесь спидометра для радио.
            </p>
          </>
        )}
        {m === "Сюжет" && (
          <div className="story">
            <img
              src="./face.svg"
              style={{
                width: 68,
                borderRadius: 18,
                filter: "hue-rotate(" + p.story * 48 + "deg)",
              }}
            />
            <small>{acts[Math.floor(p.story / 10)]}</small>
            <h1>{names[p.story]}</h1>
            <p>{lines[p.story]}</p>
            {[30, 40].includes(p.story) ? (
              <>
                <button
                  onClick={() => {
                    p.route = 1;
                    g.menu();
                  }}
                >
                  Довериться Мии • переговоры
                </button>
                <button
                  onClick={() => {
                    p.route = 2;
                    g.menu();
                  }}
                >
                  За Бруно • стычка
                </button>
              </>
            ) : p.story === 5 ? (
              gangs.slice(0, 2).map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    p.side = s;
                    g.menu();
                  }}
                >
                  Союз • {s} {s === gangs[0] ? "+25 патронов" : "+20 брони"}
                </button>
              ))
            ) : (
              <button onClick={() => g.menu()}>
                В путь <ChevronRight />
              </button>
            )}
          </div>
        )}
        {m === "Гонки" && (
          <>
            <p>
              {zones[zone]} • {p.medals} побед • Элита открывает Apex
            </p>
            {series.map((n, i) => (
              <Row
                key={n}
                title={n + " • $" + payout(i, zone)}
                info={
                  lengths[i] +
                  " точек • " +
                  limits[i] +
                  " с" +
                  (i === 2 ? " • 160 очков заноса" : "") +
                  (p.records[zone * 7 + i]
                    ? " • Рекорд " +
                      (p.records[zone * 7 + i] / 1000).toFixed(2) +
                      " с"
                    : "")
                }
                locked={!!locked(i, zone)}
                action={locked(i, zone) || "Старт"}
                fn={() => g.enterRace(i, zone)}
              />
            ))}
          </>
        )}
        {(m === "Карта" || m === "Контракты") && (
          <>
            <button className="raceLink" onClick={() => g.menu("Гонки")}>
              ⚑ Гонки • {zones[zone]}
            </button>
            <div className="grid">
              {zones.map((s, i) => (
                <button
                  key={s}
                  className={zone === i ? "on" : ""}
                  disabled={i > unlocked()}
                  onClick={() => (zone = i)}
                >
                  {s}
                  <small>
                    {i > unlocked()
                      ? "Ур. " + (i * 3 + 1)
                      : owner(i) + " " + p.control[i] + "%"}
                  </small>
                </button>
              ))}
              <i style={{ left: p.x / 43.2 + "%", top: p.y / 57.6 + "%" }}>●</i>
              {p.job >= 0 && g.kind() !== 4 && (
                <i
                  style={{
                    left: p.target.x / 43.2 + "%",
                    top: p.target.y / 57.6 + "%",
                    color: "gold",
                  }}
                >
                  ◆
                </i>
              )}
            </div>
            <p>
              {zones[zone]} • Влияние {p.control[zone]}% • Уважение{" "}
              {p.respect[zone]} • Союз {p.side || "—"}
            </p>
            {p.job >= 0 && (
              <Row
                title={jobs[p.job]}
                info={g.goal() + " • $" + reward()}
                action="Продолжить"
                fn={() => g.menu()}
              />
            )}
            {p.story === 50 && <p>Финал • {p.ending}</p>}
            {p.story < 50 && (
              <Row
                title={"Глава " + (p.story + 1) + " • " + names[p.story]}
                info={jobs[storyJob(p.story)] + " / " + zones[chapter]}
                locked={chapter > unlocked()}
                action={
                  chapter > unlocked() ? "Ур. " + (chapter * 3 + 1) : "Сюжет"
                }
                fn={() => g.start(storyJob(p.story), chapter)}
              />
            )}
            <p>Улики в помещениях • {p.found.length}/12 для особого финала</p>
            <Row
              title="След на карте"
              info="3–5 тайников • случайный маршрут на время"
              action="Поиск"
              fn={() => g.start(62, zone)}
            />
            <p>Новый контракт заменяет текущий</p>
            {jobs.slice(0, 32).map((s, i) => {
              let lock =
                (i >= 20 &&
                  i - 20 > unlocked() * 2 + (p.props.includes(5) ? 2 : 0)) ||
                (i >= 12 && i < 20 && level() < 6);
              return (
                <Row
                  key={s}
                  title={s}
                  info={
                    g.rules[i] + " • " + (p.done.includes(i) ? "✓" : "Новый")
                  }
                  action={lock ? "Закрыто" : "Начать"}
                  locked={lock}
                  fn={() => g.start(i, zone)}
                />
              );
            })}
          </>
        )}
        {m === "Тюнинг" && (
          <>
            <canvas
              width={560}
              height={170}
              style={{ width: "100%" }}
              ref={(el) => preview(el)}
            />
            <p>
              {cars[p.car]} • {Math.round(topSpeed() * 0.4)} км/ч
            </p>
            <Row
              title="Цвет кузова"
              action="Сменить"
              fn={() => (p.paint = (p.paint + 1) % 5)}
            />
            {parts.map((n, i) => (
              <Row
                key={n}
                title={n + " " + part(i) + "/3"}
                locked={part(i) >= 3}
                cost={price((part(i) + 1) * 290)}
                fn={() => p.upgrades[p.car * parts.length + i]++}
              />
            ))}
          </>
        )}
        {m === "Гараж" && (
          <>
            <Row
              title="Мастерская"
              info={cars[p.car]}
              action="Тюнинг"
              fn={() => open("Тюнинг")}
            />
            <Row
              title={cars[p.car] + " • " + Math.ceil(p.fuel) + "%"}
              locked={p.job === 29 && p.fuel > 0}
              info="Ремонт и подача"
              cost={p.props.includes(2) || !p.fuel ? 0 : price(50)}
              action={p.props.includes(2) || !p.fuel ? "Вызвать" : ""}
              fn={() => {
                p.drive = true;
                p.fuel = 100;
                g.menu();
              }}
            />
            <Row
              title="Перекраска"
              locked={p.job === 24}
              info="Снять розыск"
              cost={price(180)}
              fn={() => {
                p.paint = (p.paint + 1) % 5;
                p.heat = 0;
              }}
            />
            <Row
              title={"Тюнинг гаража " + p.tune + "/8"}
              info="+ скорость и прочность"
              locked={p.tune >= 8}
              cost={price(320 * (1 + p.tune))}
              fn={() => p.tune++}
            />
            {p.car !== 0 && p.car !== 59 && p.car !== 24 && (
              <Row
                title={cars[p.car]}
                info="Возврат к Comet"
                action={"Продать $" + Math.floor(carCost(p.car) * 0.5)}
                fn={() => {
                  p.money += Math.floor(carCost(p.car) * 0.5);
                  p.cars = p.cars.filter((i) => i !== p.car);
                  equipCar(0);
                }}
              />
            )}
            {cars.map((s, i) => {
              const own = p.cars.includes(i),
                lock =
                  !own &&
                  (i === 59
                    ? p.medals < 1 ||
                      !p.records.some((r, n) => n % 7 === 6 && r > 0)
                    : i === 24
                      ? p.story < 20
                      : i > 5 + level() && !p.props.includes(6));
              return (
                <Row
                  key={s}
                  icon={<CarFront color={colors[i % 5]} />}
                  title={s}
                  info={
                    classes[chassis(i)] +
                    " • " +
                    Math.round(topSpeed(i) * 0.4) +
                    " км/ч" +
                    " • груз " +
                    capacity(i)
                  }
                  locked={lock || p.car === i}
                  action={
                    lock
                      ? i === 59
                        ? "Элита"
                        : i === 24
                          ? "Финал"
                          : "Ур. " + (i - 5)
                      : p.car === i
                        ? "Выбрано"
                        : own
                          ? "Выбрать"
                          : ""
                  }
                  cost={own ? 0 : carCost(i)}
                  fn={() => {
                    equipCar(i);
                  }}
                />
              );
            })}
          </>
        )}
        {m === "Арсенал" && (
          <>
            <Row
              title={guns[p.gun] + " • " + p.mods[p.gun] + "/5"}
              info="Урон +8"
              cost={price((p.mods[p.gun] + 1) * 320)}
              locked={p.mods[p.gun] >= 5}
              fn={() => p.mods[p.gun]++}
            />
            <Row
              title="Аптечка"
              cost={price(60)}
              locked={p.hp >= 100 + 25 * p.skills[3]}
              fn={() => (p.hp = 100 + p.skills[3] * 25)}
            />
            <Row
              title="Броня"
              cost={price(95)}
              locked={p.armor >= 100}
              fn={() => (p.armor = 100)}
            />
            <Row
              title={"Патроны • " + p.ammo}
              action="+60 • $40"
              cost={40}
              fn={() => (p.ammo += 60)}
            />
            {guns.map((s, i) => {
              const own = p.guns.includes(i);
              return (
                <Row
                  key={s}
                  icon={<Crosshair color={colors[i % 5]} />}
                  title={s}
                  info={
                    "Урон " +
                    (24 + i * 2 + p.skills[0] * 7 + p.mods[i] * 8) +
                    " • темп " +
                    (1 + (i % 4))
                  }
                  action={p.gun === i ? "В руках" : own ? "Взять" : ""}
                  locked={p.gun === i}
                  cost={own ? 0 : gunCost(i)}
                  fn={() => {
                    equipGun(i);
                  }}
                />
              );
            })}
          </>
        )}
        {m === "Навыки" && (
          <>
            <p>
              Свободные очки • {pts} / Следующий уровень через{" "}
              {100 - (p.xp % 100)} XP
            </p>
            {["Водитель", "Боец", "Предприниматель", "Лидер"].map((name, i) => {
              const base = [1, 0, 8, 7][i],
                opts = [
                  ["Быстрый заряд", "Двойной дрифт"],
                  ["Урон +15", "Броня за победу"],
                  ["Доход +40%", "Скидка 14%"],
                  ["Влияние +6", "Опыт +35"],
                ][i];
              return (
                <div key={name}>
                  <p>
                    {name} • нужно {perks[base]} 2/4
                  </p>
                  <nav>
                    {opts.map((o, n) => (
                      <button
                        key={o}
                        className={p.talents[i] === n + 1 ? "on" : ""}
                        disabled={p.skills[base] < 2}
                        onClick={() => (p.talents[i] = n + 1)}
                      >
                        {o}
                      </button>
                    ))}
                  </nav>
                </div>
              );
            })}
            {perks.map((s, i) => (
              <Row
                key={s}
                title={s}
                info={"◆".repeat(p.skills[i]) + "◇".repeat(4 - p.skills[i])}
                locked={pts <= 0 || p.skills[i] >= 4}
                action="+1"
                fn={() => p.skills[i]++}
              />
            ))}
          </>
        )}
        {m === "Бизнес" && (
          <>
            <p>
              Рынок {Math.round(market() * 100)}% • Доход ${income()} / мин • до
              4 часов вне игры
            </p>
            {p.props.includes(4) && (
              <Row
                title={"Товар на складе • " + p.goods}
                action={"Продать $" + p.goods * 90}
                locked={!p.goods}
                fn={() => {
                  p.money += p.goods * 90;
                  p.goods = 0;
                }}
              />
            )}
            {properties.map((s, i) => (
              <Row
                key={s}
                title={s}
                info={
                  "$" +
                  profit(i) +
                  "/мин " +
                  ([
                    "",
                    "",
                    "Бесплатный ремонт",
                    "Скидка 10%",
                    "",
                    "Новые заказы",
                    "Все авто",
                  ][i] || "")
                }
                action={
                  p.props.includes(i)
                    ? p.invest[i] === 4
                      ? "Макс."
                      : "↑ " + (p.invest[i] + 1) + " • $" + price((i + 1) * 200)
                    : ""
                }
                locked={p.invest[i] >= 4}
                cost={price(
                  p.props.includes(i) ? (i + 1) * 200 : 650 + i * i * 190,
                )}
                fn={() =>
                  p.props.includes(i) ? p.invest[i]++ : p.props.push(i)
                }
              />
            ))}
          </>
        )}
        {m === "Награды" &&
          achievements.flatMap((v, i) =>
            Array.from({ length: 6 }, (_, j) => {
              const n = [5, 10, 4, 3, 2, 3, 1, 500, 100, 1][i] * (j + 1);
              return (
                <Row
                  key={i + "-" + j}
                  title={
                    [
                      "Контракты",
                      "Победы в бою",
                      "Авто",
                      "Арсенал",
                      "Объекты",
                      "Главы",
                      "Алмазы",
                      "Метры",
                      "Репутация",
                      "Районы",
                    ][i] +
                    " • " +
                    n
                  }
                  info={v >= n ? "🏆 Открыто" : v + " / " + n}
                />
              );
            }),
          )}
        {m === "Настройки" && (
          <nav>
            <button onClick={() => (p.quality = (p.quality + 1) % 3)}>
              Графика • {["Эко", "Средняя", "Высокая"][p.quality]}
            </button>
            <button onClick={() => (p.lefty = !p.lefty)}>
              {p.lefty ? "Левая" : "Правая"} рука
            </button>
            {(
              [
                "shake",
                "sensitivity",
                "scale",
                "opacity",
                "aim",
                "musicVol",
                "sfxVol",
              ] as const
            ).map((k, i) => (
              <label className="slider" key={k}>
                {
                  [
                    "Тряска",
                    "Чувствительность",
                    "Размер кнопок",
                    "Видимость",
                    "Автоприцел",
                    "Музыка",
                    "Эффекты",
                  ][i]
                }{" "}
                {p[k]}%
                <input
                  type="range"
                  min={[0, 60, 80, 40, 0, 0, 0][i]}
                  max={[100, 160, 120, 100, 100, 100, 100][i]}
                  value={p[k]}
                  onChange={(e) => (p[k] = +e.target.value)}
                />
              </label>
            ))}
            {prestige() ? (
              <button onClick={() => switchCareer(0)}>Основная карьера</button>
            ) : (
              p.story === 50 && (
                <>
                  <button onClick={() => switchCareer(0)}>
                    Престиж • Sprint
                  </button>
                  <button onClick={() => switchCareer(1)}>
                    Престиж • $2500
                  </button>
                </>
              )
            )}
            <button onClick={() => (p.music = !p.music)}>
              Музыка {p.music ? "✓" : "—"}
            </button>
            <button onClick={() => (p.sound = !p.sound)}>
              Звуки {p.sound ? "✓" : "—"}
            </button>
            <button
              onClick={() => {
                const a = document.createElement("a");
                a.href = URL.createObjectURL(
                  new Blob([JSON.stringify(p)], { type: "application/json" }),
                );
                a.download = "crime-city.json";
                a.click();
                setTimeout(() => URL.revokeObjectURL(a.href), 3000);
              }}
            >
              Экспорт
            </button>
            <label>
              Импорт
              <input
                type="file"
                accept=".json"
                hidden
                onChange={async (e) => {
                  try {
                    const v = parse(await e.target.files![0].text());
                    Object.assign(p, v);
                    if (save()) location.reload();
                  } catch {
                    g.toast("Ошибка сохранения");
                  }
                }}
              />
            </label>
          </nav>
        )}
        {m !== "Меню" && (
          <button className="back" onClick={() => g.menu("Меню")}>
            Все разделы
          </button>
        )}
      </article>
    </aside>
  );
}
function App() {
  const ready = p.job >= 0;
  return (
    <>
      <canvas id="world" />
      {nearDoor() && !inside() && (
        <button
          className="door"
          onClick={() => {
            enter();
            g.menu();
          }}
        >
          Войти • {venues[nearDoor()!.type]}
        </button>
      )}
      {inside() && (
        <button
          className="door"
          onClick={() => {
            if (counter()) {
              const m = service();
              p.room = -1;
              open(m);
            } else {
              p.room = -1;
              save();
            }
          }}
        >
          {counter() ? "Обратиться • " + service() : "Выйти • " + venue()}
        </button>
      )}
      <div className="stats" onClick={() => open("Навыки")}>
        <div className="avatar">
          <img src="./face.svg" />
          <b>{level()}</b>
        </div>
        <div className="bars">
          <strong>$ {p.money.toLocaleString("ru")}</strong>
          <span>
            <Heart fill="#ff4169" />
            <i>
              <u style={{ width: p.hp / (1 + 0.25 * p.skills[3]) + "%" }} />
            </i>
          </span>
          <span>
            <Shield fill="#48cafa" />
            <i>
              <u style={{ width: p.armor + "%", background: "#48cafa" }} />
            </i>
          </span>
        </div>
      </div>
      <div className="stars">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Star
            key={i}
            size={19}
            fill={p.heat > i - 1 ? "gold" : "#25273d"}
            color={p.heat > i - 1 ? "gold" : "#83849d"}
          />
        ))}
      </div>
      <button className="mission" onClick={() => open("Контракты")}>
        <span>
          <Package />
        </span>
        <div>
          <b>
            {inside()
              ? "Идите к стойке"
              : p.race >= 0
                ? series[p.race]
                : ready
                  ? jobs[p.job]
                  : "Новый контракт"}
          </b>
          <small>
            {p.job >= 32 && p.job < 62 ? p.phase + 1 + "/2 • " : ""}
            {p.race >= 0
              ? p.step
                ? p.step +
                  "/" +
                  lengths[p.race] +
                  " • " +
                  p.raceTime.toFixed(1) +
                  " c" +
                  (p.race === 2 ? " • " + Math.floor(p.slide) + "/160" : "")
                : "К старту на машине"
              : p.active && [2, 8].includes(g.kind()) && p.job !== 12
                ? "Держите прицел • целей " +
                  g.mobs.filter((m) => !m.cop).length
                : g.goal()}
            {ready && !g.timed() && g.kind() !== 6 && !g.progress
              ? " • $" + reward()
              : ""}
            {p.race < 0 && ready && g.timed()
              ? " • " + Math.ceil(p.left) + " с"
              : ""}
            {g.progress > 0 ? " • " + g.progress.toFixed(1) + " c" : ""}
            {g.kind() === 6 ? " • ♥ " + Math.ceil(p.ally) : ""}
          </small>
        </div>
        <ChevronRight />
      </button>
      <button className="pause" onClick={() => open("Меню")}>
        <Menu />
      </button>
      <button className="map" onClick={() => open("Карта")}>
        <canvas width="240" height="240" id="mini" />
        <b>
          {hour()}ч {["☾", "☂", "≋"][weather()]}
        </b>
        <small>{zones[district(p.x, p.y)]}</small>
      </button>
      <div
        style={{ opacity: p.opacity / 100, scale: p.scale / 100 }}
        className={p.lefty ? "lefty" : ""}
        id="stick"
        onPointerDown={(e) => {
          stick = e.pointerId;
          e.currentTarget.setPointerCapture(stick);
          const r = e.currentTarget.getBoundingClientRect();
          origin = [r.x + r.width / 2, r.y + r.height / 2];
          drag(e);
        }}
        onPointerMove={drag}
      >
        <div
          style={{
            transform:
              "translate(" + input.x * 38 + "px," + input.y * 38 + "px)",
          }}
        />
      </div>
      <div className="dock">
        {titles.slice(0, 4).map((s, i) => {
          const Icon = icons[i];
          return (
            <button key={s} onClick={() => open(s)}>
              <Icon />
              {s}
            </button>
          );
        })}
      </div>
      <div
        className={"actions " + (p.lefty ? "lefty" : "")}
        style={{ opacity: p.opacity / 100, scale: p.scale / 100 }}
      >
        {p.drive &&
          ["ShiftLeft", "KeyN"].map((key, i) => (
            <button
              key={key}
              className={"pedal pedal" + i}
              style={
                i
                  ? {
                      background:
                        "linear-gradient(90deg,#138db5 " +
                        p.tank +
                        "%,#15203d 0)",
                    }
                  : {}
              }
              onPointerDown={(e) => {
                input.keys.add(key);
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onLostPointerCapture={() => input.keys.delete(key)}
            >
              {i ? "N₂O" : "DRIFT"}
            </button>
          ))}
        <button
          className="exit"
          onClick={() => (inside() ? (p.room = -1) : g.car())}
        >
          {p.drive ? <LogOut /> : <CarFront />}
        </button>
        <button
          className="fire"
          onPointerMove={(e) => {
            if (fire === e.pointerId) {
              const r = e.currentTarget.getBoundingClientRect();
              g.aimStick.x = e.clientX - r.left - r.width / 2;
              g.aimStick.y = e.clientY - r.top - r.height / 2;
            }
          }}
          onPointerDown={(e) => {
            fire = e.pointerId;
            input.fire = true;
            e.currentTarget.setPointerCapture(fire);
          }}
        >
          {g.kind() === 3 && !p.drive ? <Hand /> : <Crosshair />}
        </button>
        <button
          className="gun"
          onContextMenu={(e) => {
            e.preventDefault();
            g.reload();
          }}
          onClick={() => {
            if (p.guns.length === 1) open("Арсенал");
            else open("Выбор");
          }}
        >
          {guns[p.gun]}
          <b>
            {Math.min(g.mag, p.ammo)} / {p.ammo}
          </b>
        </button>
      </div>
      {p.drive && (
        <div className="speed" onClick={() => open("Радио")}>
          ♫
          <CarFront size={17} /> {Math.round(g.speed * 0.4)} км/ч •{" "}
          {Math.ceil(p.fuel)}%
        </div>
      )}
      {g.panel === "Итоги" ? <Results /> : g.panel && <MenuPage />}
      {storageWarning && <output>{storageWarning}</output>}
      {performance.now() < g.until && <output>{g.notice}</output>}
    </>
  );
}
function drag(e: React.PointerEvent) {
  if (stick !== e.pointerId) return;
  const x = e.clientX - origin[0],
    y = e.clientY - origin[1],
    l = Math.max((42 * p.scale) / p.sensitivity, Math.hypot(x, y));
  input.x = x / l;
  input.y = y / l;
}
function release(e: PointerEvent) {
  if (e.pointerId === stick) {
    stick = -1;
    input.x = input.y = 0;
  }
  if (e.pointerId === fire) {
    fire = -1;
    g.aimStick.x = g.aimStick.y = 0;
    input.fire = false;
  }
}
window.onpointerup = window.onpointercancel = release;
window.addEventListener("pointerdown", g.wake);
window.onkeydown = (e) => {
  g.wake();
  if (e.target instanceof HTMLInputElement) return;
  if (e.repeat) return;
  if (e.code === "Escape") g.menu(g.panel ? "" : "Меню");
  else if (e.code === "KeyM") g.menu(g.panel ? "" : "Карта");
  else if (!g.panel) {
    input.keys.add(e.code);
    if (e.code === "KeyR") g.reload();
    if (e.code === "KeyE") {
      if (inside()) p.room = -1;
      else if (nearDoor()) enter();
      else g.car();
    }
  }
};
window.onkeyup = (e) => input.keys.delete(e.code);
window.onpagehide = () => g.menu(g.panel || "Меню");
document.onvisibilitychange = () => {
  if (document.hidden) g.menu(g.panel || "Меню");
};
setInterval(save, 3000);
const root = createRoot(document.getElementById("root")!);
let last = performance.now(),
  ui = 0;
function frame(t: number) {
  if (p.quality === 0 && t - last < 31) {
    requestAnimationFrame(frame);
    return;
  }
  let dt = Math.min(0.08, (t - last) / 1000);
  while (dt > 0) {
    g.tick(Math.min(0.02, dt));
    dt -= 0.02;
  }
  last = t;
  if (t > ui) {
    root.render(<App />);
    ui = t + (g.panel ? 85 : 48);
  }
  const canvas = document.querySelector<HTMLCanvasElement>("#world");
  if (canvas && !g.panel) draw(canvas, document.querySelector("#mini")!);
  requestAnimationFrame(frame);
}
if (p.active) {
  p.active = false;
}
requestAnimationFrame(frame);
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js", {
    scope: "./",
    updateViaCache: "none",
  });
