import { p, parse, fresh, jobs, save, income } from "./data";
import { start, menu, tick, kind, mobs, input, traffic } from "./engine";
function check(v: boolean, msg: string) {
  if (!v) throw Error(msg);
}
traffic.length = 0;
for (let j = 0; j < jobs.length; j++) {
  Object.assign(p, fresh(), {
    xp: 4500,
    story: j >= 32 && j < 62 ? j - 12 : 0,
  });
  start(j, j >= 32 && j < 62 ? storyZone(p.story) : j % 6);
  menu();
  for (let n = 0; n < 2000 && p.job >= 0; n++) {
    p.x = p.target.x;
    p.y = p.target.y;
    if (kind() === 3 && !p.step) {
      p.drive = false;
      input.keys.add("KeyE");
    }
    for (const m of mobs) m.hp = 0;
    tick(0.035);
    if (n === 6) parse(JSON.stringify(p));
  }
  if (j >= 32 && j < 62) check(p.story === j - 11, "story " + j);
  check(
    p.job === -1 && p.money > 250 && p.wins === 1 && p.done.includes(j),
    j + " " + jobs[j],
  );
}
Object.assign(p, fresh(), { props: [0, 1, 4], time: Date.now() - 120050 });
tick(0.01);
check(p.money === 250 + income() * 2 && p.goods === 2, "income");
tick(0.01);
check(p.money === 250 + income() * 2, "duplicate income");
let rejected = false;
try {
  parse("{}");
} catch {
  rejected = true;
}
check(rejected, "invalid save");
console.log("63 contracts, rewards, income and save schema passed");
import { enterRace, free } from "./engine";
import { cars, guns, zones, restore } from "./data";
check(
  cars.length === 60 && guns.length === 40 && zones.length === 12,
  "catalogue",
);
const legacy: any = fresh();
delete legacy.schema;
delete legacy.upgrades;
legacy.control = [2, 5, 20, 0, 15, 99];
legacy.respect = legacy.control;
legacy.money = 12345;
const db = new Map([["city", JSON.stringify(legacy)]]);
const migrated = restore({
  getItem: (k: string) => db.get(k),
  setItem: (k: string, v: string) => db.set(k, v),
} as unknown as Storage);
check(
  migrated.money === 12345 &&
    migrated.control.length === 12 &&
    migrated.control[5] === 99 &&
    db.get("city_v1_backup") === db.get("city"),
  "migration",
);
for (let z = 0; z < 12; z++) {
  Object.assign(p, fresh(), { xp: 4000 });
  enterRace(1, z);
  for (let i = 0; i < 5; i++) {
    check(free(p.target.x, p.target.y), "route");
    Object.assign(p, p.target);
    tick(0.016);
  }
  check(p.medals === 1 && p.records[7 * z + 1] > 0, "race prize");
}
console.log("Migration, catalogues and 12 circuit routes passed");
import { work, recruit, assist } from "./crew";
Object.assign(p, fresh(), { money: 1000, team: "QA" });
recruit(0);
p.tasks[0] = 1;
work();
check(p.money === 680 && p.loyal[0] === 39, "crew");
p.escort = 0;
p.clock = 1.34;
const foe = { x: p.x, y: p.y, hp: 50 };
assist(0.02, [foe], () => {});
check(foe.hp < 50, "companion");
import { storyZone } from "./story";
import { nearDoor, enter, inside } from "./rooms";
Object.assign(p, fresh(), { x: 240, y: 400, drive: false });
check(!!nearDoor(), "door");
enter();
check(inside(), "interior");
