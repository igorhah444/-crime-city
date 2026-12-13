const assert = require("node:assert/strict"),
  fs = require("fs"),
  path = require("path"),
  http = require("http");
const out = process.env.SHOTS || "/tmp/underworld";
fs.mkdirSync(out, { recursive: true });
const game = "http://127.0.0.1:4295/-crime-city/";
let root = process.env.OLD_BUILD || "dist";
const server = http
  .createServer((req, res) => {
    const rel =
      req.url.split("?")[0].replace(/^\/-crime-city\//, "") || "index.html";
    if (rel.includes("..") || !fs.existsSync(path.join(root, rel))) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.setHeader(
      "Content-Type",
      {
        ".js": "text/javascript",
        ".css": "text/css",
        ".html": "text/html",
        ".svg": "image/svg+xml",
        ".webmanifest": "application/manifest+json",
        ".png": "image/png",
      }[path.extname(rel)] || "application/octet-stream",
    );
    res.setHeader("Cache-Control", "no-cache");
    fs.createReadStream(path.join(root, rel)).pipe(res);
  })
  .listen(4295, "127.0.0.1");
(async () => {
  const b = await require("playwright").chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  try {
    const ctx = await b.newContext({
      hasTouch: true,
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const errors = [];
    async function open() {
      const a = await ctx.newPage();
      a.on("pageerror", (e) => errors.push(e.message));
      await a.addInitScript(() => {
        window.draws = [];
        const c = CanvasRenderingContext2D.prototype,
          draw = c.setTransform;
        c.setTransform = function (...args) {
          if (this.canvas.id === "mini") window.draws.push(performance.now());
          return draw.apply(this, args);
        };
      });
      await a.goto(game);
      await a.locator(".stats").waitFor({ timeout: 5000 });
      await a.evaluate(() => navigator.serviceWorker.ready.then(() => true));
      return a;
    }
    let a = await open();
    if (process.env.OLD_BUILD) {
      await a.locator(".dock button").nth(2).tap();
      await a.getByText("$95", { exact: true }).tap();
      const old = await a.evaluate(() => {
        return localStorage.city;
      });
      root = "dist";
      await a.evaluate(async () => {
        const r = await navigator.serviceWorker.ready;
        await r.update();
      });
      await a.waitForFunction(
        async () => !!(await navigator.serviceWorker.ready).waiting,
      );
      await a.close();
      await new Promise((resolve) => setTimeout(resolve, 1300));
      a = await open();
      await a.locator(".pause").tap();
      assert(
        await a.evaluate(
          (v) =>
            localStorage.city_v1_backup === v &&
            localStorage.city === v &&
            JSON.parse(localStorage.city2).money === 155,
          old,
        ),
      );
      console.log("v1 worker to v2 update, legacy backup & migration OK");
      await a.locator("header button").tap();
    }
    await a.waitForTimeout(500);
    const shot = async (n) => {
      await a.waitForTimeout(450);
      await a.screenshot({ path: out + "/" + n + ".png" });
    };
    await shot("street");
    await a.locator(".pause").tap();
    const base = await a.evaluate(() => JSON.parse(localStorage.city2));
    async function fixture(data) {
      await a.close();
      const setup = await ctx.newPage();
      await setup.goto(game + "face.svg");
      await setup.evaluate((v) => (localStorage.city2 = JSON.stringify(v)), {
        ...base,
        ...data,
      });
      await setup.close();
      await new Promise((resolve) => setTimeout(resolve, 1300));
      a = await open();
    }
    await a.getByText("Телефон", { exact: true }).tap();
    await shot("phone");
    await fixture({ room: 4, drive: false, job: -1, ry: 58 });
    await shot("interior");
    await fixture({
      job: -1,
      clock: 85,
      heat: 5.8,
      car: 2,
      cars: [0, 2],
      paint: 2,
      drive: true,
      x: 880,
      y: 480,
      a: 0,
    });
    await shot("pursuit");
    await a.setViewportSize({ width: 844, height: 390 });
    await shot("landscape");
    await fixture({
      job: 9,
      race: 1,
      x: 480,
      y: 480,
      target: { x: 480, y: 480 },
      step: 0,
      car: 2,
      cars: [0, 2],
      a: 0,
      clock: 90,
    });
    await a.keyboard.down("d");
    await a.waitForTimeout(400);
    await shot("race");
    await a.keyboard.up("d");
    await a.locator(".pause").tap();
    await a.locator("article").getByText("Гараж", { exact: true }).click();
    await a.getByText("Тюнинг", { exact: true }).first().click();
    await shot("garage");
    for (const [width, height] of [
      [320, 568],
      [375, 667],
      [430, 932],
      [667, 375],
      [844, 390],
      [1280, 800],
    ]) {
      await a.setViewportSize({ width, height });
      await a.waitForTimeout(150);
      const outside = await a.evaluate(() =>
        [
          ...document.querySelectorAll(
            "#stick,.actions button,.map,.pause,.mission,.dock",
          ),
        ]
          .filter((el) => {
            let r = el.getBoundingClientRect();
            return (
              r.x < 0 ||
              r.y < 0 ||
              r.bottom > innerHeight + 1 ||
              r.right > innerWidth + 1
            );
          })
          .map((x) => x.className || x.id),
      );
      assert.deepEqual(outside, [], width + "px " + outside);
    }
    await fixture({ story: 50, job: -1, money: 5005 });
    async function settings() {
      await a.locator(".pause").tap();
      await a.getByText("Настройки", { exact: true }).tap();
    }
    await settings();
    await a.getByText("Престиж • Sprint", { exact: true }).tap();
    await a.waitForFunction(() => localStorage.underworldSlot === "plus");
    await a.waitForLoadState("domcontentloaded");
    await a.waitForTimeout(500);
    await settings();
    assert.equal(
      await a.evaluate(() => JSON.parse(localStorage.city2_plus).car),
      2,
    );
    await a.getByText("Основная карьера", { exact: true }).tap();
    await a.waitForTimeout(750);
    assert.equal(
      await a.evaluate(() => JSON.parse(localStorage.city2).money),
      5005,
    );
    console.log("Prestige isolation OK");
    for (const quality of [2, 1, 0]) {
      await fixture({ quality, job: -1, clock: 80 });
      const cdp = await ctx.newCDPSession(a);
      async function heap() {
        await cdp.send("HeapProfiler.collectGarbage");
        return Math.round(
          (await cdp.send("Runtime.getHeapUsage")).usedSize / 1024,
        );
      }
      await a.waitForTimeout(1100);
      const before = await heap();
      await a.evaluate(() => (window.draws = []));
      await a.keyboard.down("d");
      await a.waitForTimeout(6000);
      await a.keyboard.up("d");
      const frames = await a.evaluate(() => {
        let d = window.draws;
        return [
          ((1000 * (d.length - 1)) / (d.at(-1) - d[0])).toFixed(1),
          d
            .slice(1)
            .map((v, i) => v - d[i])
            .sort((a, b) => a - b)[Math.floor(d.length * 0.95)],
        ];
      });
      console.log(
        "quality, fps/p95 ms, heap KB",
        quality,
        frames,
        before,
        await heap(),
      );
    }
    assert.deepEqual(errors, []);
    console.log("Six viewport bounds, screenshots and JS errors OK");
  } finally {
    await b.close();
    server.close();
  }
})();
