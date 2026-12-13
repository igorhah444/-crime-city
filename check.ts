import { p, parse, fresh, jobs, save, income } from "./data";
import { start, menu, tick, kind, mobs, input, traffic } from "./engine";
function check(v: boolean, msg: string) {
  if (!v) throw Error(msg);
}
traffic.length = 0;
for (let j = 0; j < jobs.length; j++) {
  Object.assign(p, fresh(), { xp: 1800, story: 20 });
  start(j, j % 6);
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
console.log("32 contracts, rewards, income and save schema passed");
