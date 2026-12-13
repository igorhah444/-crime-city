import { useState } from "react";
import { p, colors, save, names, zones, district } from "./data";
import { banner, recruit } from "./crew";
export function CrewPage() {
  const [name, set] = useState(p.team);
  return (
    <>
      <div className="story">
        <h2 style={{ color: colors[p.hue] }}>
          {banner()} {p.team || "Своя команда"}
        </h2>
        <input
          className="team"
          placeholder="Название команды"
          value={name}
          maxLength={18}
          onChange={(e) => set(e.target.value)}
        />
        <nav>
          <button onClick={() => (p.hue = (p.hue + 1) % 5)}>Цвет</button>
          <button onClick={() => (p.emblem = (p.emblem + 1) % 4)}>
            Эмблема
          </button>
        </nav>
        <button
          disabled={!name.trim()}
          onClick={() => {
            p.team = name.trim();
            p.home = district(p.x, p.y);
            save();
          }}
        >
          Штаб здесь • {zones[district(p.x, p.y)]}
        </button>
      </div>
      {p.team && (
        <>
          <p>
            Штаб • {zones[p.home]}. Участники получают опыт и выполняют
            поручения после каждого контракта.
          </p>
          {p.members.map((rank, i) => (
            <section key={i}>
              <div>
                <b>
                  {names[i]}{" "}
                  {rank ? ["", "• Новичок", "• Агент", "• Капитан"][rank] : ""}
                </b>
                {rank ? (
                  <>
                    <small>
                      Лояльность {p.loyal[i]} • сила{" "}
                      {8 +
                        i +
                        rank * 4 +
                        p.gear[i] * 5 +
                        Math.floor(p.loyal[i] / 12)}
                    </small>
                    <nav>
                      <button
                        onClick={() => {
                          if (p.escort === i) p.escort = -1;
                          else {
                            p.escort = i;
                            p.tasks[i] = 0;
                          }
                        }}
                      >
                        {p.escort === i ? "Со мной ✓" : "Взять"}
                      </button>
                      <button
                        disabled={p.escort === i}
                        onClick={() => (p.tasks[i] = (p.tasks[i] + 1) % 3)}
                      >
                        {["Поручение", "Прибыль", "Влияние"][p.tasks[i]]}
                      </button>
                      <button
                        disabled={rank >= 3 || p.loyal[i] < rank * 40}
                        onClick={() => p.members[i]++}
                      >
                        Ранг • {rank >= 3 ? "макс" : rank * 40 + " ♥"}
                      </button>
                      <button
                        disabled={p.money < 500 || p.gear[i] >= 3}
                        onClick={() => {
                          p.money -= 500;
                          p.gear[i]++;
                        }}
                      >
                        Экип. {p.gear[i]} • $500
                      </button>
                    </nav>
                  </>
                ) : (
                  <button
                    disabled={p.money < 400 + i * 160}
                    onClick={() => recruit(i)}
                  >
                    Нанять • ${400 + i * 160}
                  </button>
                )}
              </div>
            </section>
          ))}
        </>
      )}
    </>
  );
}
