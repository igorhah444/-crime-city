import React from "react";
import {
  Users,
  Newspaper,
  Map,
  Landmark,
  Car,
  Building,
  ChartColumn,
  Camera,
  Music,
  MessageCircle,
  BriefcaseBusiness,
  Shirt,
} from "lucide-react";
import {
  p,
  names,
  lines,
  colors,
  zones,
  jobs,
  save,
  district,
  income,
  level,
  unlocked,
} from "./data";
import { start, menu, stations, toast } from "./engine";
import { storyJob, storyZone } from "./story";
const apps = [
  "Контакты",
  "Сообщения",
  "Карта",
  "Банк",
  "Гараж",
  "Бизнес",
  "Новости",
  "Статистика",
  "Контракты",
  "Камера",
  "Радио",
  "Стиль",
];
const icons = [
  Users,
  MessageCircle,
  Map,
  Landmark,
  Car,
  Building,
  Newspaper,
  ChartColumn,
  BriefcaseBusiness,
  Camera,
  Music,
  Shirt,
];
export function Phone({
  open,
  name: m,
}: {
  name: string;
  open: (s: string) => void;
}) {
  const z = district(p.x, p.y);
  if (m === "Телефон")
    return (
      <div className="phone">
        {apps.map((app, i) => {
          const Icon = icons[i];
          return (
            <button key={app} onClick={() => open(app)}>
              <span
                style={{
                  background:
                    "linear-gradient(130deg," +
                    colors[(i + 2) % 5] +
                    ",#262346)",
                }}
              >
                <Icon />
              </span>
              {app}
            </button>
          );
        })}
      </div>
    );
  if (m === "Стиль")
    return (
      <>
        <p>Куртка • выберите цвет</p>
        <nav>
          {colors.map((c, i) => (
            <button
              key={c}
              style={{ background: c, color: "#161833" }}
              onClick={() => (p.shirt = i)}
            >
              {p.shirt === i ? "✓" : "●"}
            </button>
          ))}
        </nav>
      </>
    );
  if (m === "Банк")
    return (
      <>
        <p>
          Наличные ${p.money} • на счёте ${p.bank}
        </p>
        <p>Вклад приносит 1% за завершённое задание, максимум $500.</p>
        <nav>
          {[100, 1000, 10000].map((n) => (
            <React.Fragment key={n}>
              <button
                disabled={p.money < n}
                onClick={() => {
                  p.money -= n;
                  p.bank += n;
                  save();
                }}
              >
                Внести ${n}
              </button>
              <button
                disabled={p.bank < n}
                onClick={() => {
                  p.money += n;
                  p.bank -= n;
                  save();
                }}
              >
                Снять ${n}
              </button>
            </React.Fragment>
          ))}
        </nav>
        <button
          disabled={!p.bank}
          onClick={() => {
            p.money += p.bank;
            p.bank = 0;
            save();
          }}
        >
          Снять всё
        </button>
      </>
    );
  if (m === "Радио")
    return (
      <>
        {stations.map((s, i) => (
          <button
            key={s}
            className="back"
            onClick={() => {
              p.radio = i;
              p.music = true;
              menu();
            }}
          >
            {p.radio === i ? "♫ " : ""}
            {s}
          </button>
        ))}
      </>
    );
  if (m === "Статистика")
    return (
      <p>
        Ур. {level()} • {p.wins} заданий • {p.kills} побед в бою •{" "}
        {Math.round(p.miles)} м • {p.medals} гонок выиграно • {p.found.length}{" "}
        улик • {income()} $/мин • {p.cars.length} авто • {p.props.length}{" "}
        объектов
      </p>
    );
  if (m === "Новости")
    return (
      <>
        <p>{p.news}</p>
        <p>
          {zones[z]} • влияние {p.control[z]}% • уважение {p.respect[z]}
        </p>
        <button onClick={() => open("Карта")}>На карту</button>
      </>
    );
  if (m === "Сообщения")
    return (
      <>
        {lines
          .slice(0, p.story + 1)
          .map((s, i) => (
            <section key={i}>
              <div>
                {names[i]}
                <p>{s}</p>
                {p.story === i && (
                  <button
                    disabled={storyZone(i) > unlocked()}
                    onClick={() => start(storyJob(i), storyZone(i))}
                  >
                    {jobs[storyJob(i)]}
                  </button>
                )}
              </div>
            </section>
          ))
          .reverse()}
      </>
    );
  if (m === "Контакты")
    return (
      <>
        {names.slice(0, Math.min(20, p.story + 2)).map((s, i) => (
          <section key={i}>
            <div>
              {s}
              <small>{jobs[i]}</small>
            </div>
            <button onClick={() => start(i, z)}>Заказ</button>
          </section>
        ))}
      </>
    );
  if (m === "Камера")
    return (
      <>
        <canvas
          style={{ width: "100%" }}
          ref={(el) => {
            if (el) {
              const world =
                document.querySelector<HTMLCanvasElement>("#world")!;
              el.width = world.width;
              el.height = world.height;
              el.getContext("2d")!.drawImage(world, 0, 0);
            }
          }}
        />
        <button
          onClick={() => {
            const a = document.createElement("a");
            a.download = "City.png";
            a.href = document
              .querySelector<HTMLCanvasElement>("#world")!
              .toDataURL();
            a.click();
            toast("Кадр готов");
          }}
        >
          Сохранить кадр
        </button>
      </>
    );
  return null;
}
