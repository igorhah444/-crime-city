const assert = require("node:assert");
(async () => {
  let b = await require("playwright").chromium.launch({
      executablePath: "/usr/bin/chromium",
      args: ["--no-sandbox"],
    }),
    p = await b.newPage({ hasTouch: true });
  try {
    p.on("console", (m) => console.log(m.text()));
    p.on("requestfailed", (r) => console.log(r.url(), r.failure()));
    p.on("pageerror", console.error);
    const site = process.env.GAME_URL ?? "http://localhost:4173/";
    await p.goto(site);
    assert.equal(
      await p.evaluate(async () => (await navigator.serviceWorker.ready).scope),
      site,
    );
    assert(await p.evaluate(async () => (await caches.keys()).length > 0));
    for (let [width, height] of [
      [390, 844],
      [1280, 800],
    ]) {
      await p.setViewportSize({ width, height });
      await p.waitForTimeout(500);
      await p.screenshot({ path: "/tmp/" + width + ".png" });
    }
    await p.setViewportSize({ width: 390, height: 844 });
    const cdp = await p.context().newCDPSession(p);
    const joystick = async (dx, dy) => {
      const box = await p.locator("#stick").boundingBox();
      const x = box.x + box.width / 2,
        y = box.y + box.height / 2;
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x, y }],
      });
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: x + dx, y: y + dy }],
      });
    };
    const stop = () =>
      cdp.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
    await joystick(0, -50);
    await p.waitForFunction(
      () => document.querySelector(".mission").innerText.includes("Доставьте"),
      null,
      { timeout: 5000 },
    );
    await stop();
    await p.waitForTimeout(600);

    await p.locator(".pause").click();
    const read = () => p.evaluate(() => JSON.parse(localStorage.city2));
    let a = await read();
    assert.equal(a.step, 1);
    console.log("Touch pickup OK", a.y);
    await p.reload();
    await p.waitForTimeout(350);
    assert.equal((await read()).step, a.step);
    await joystick(50, 0);
    await p.waitForFunction(
      () =>
        document.querySelector(".mission").innerText.includes("Новый контракт"),
      null,
      { timeout: 6000 },
    );
    await stop();
    await p.locator(".results").waitFor({ timeout: 2000 });
    await p.waitForTimeout(600);
    await p.screenshot({ path: "/tmp/result.png" });
    const cash = (await read()).money;
    assert([745, 844].includes(cash));
    await p.locator(".offer").first().tap();
    assert.equal((await read()).car, 2);
    assert.equal((await read()).money, cash - 675);
    await p.locator(".next button").tap();
    await p.locator(".results").waitFor({ state: "hidden" });
    assert.equal((await read()).job, 1);
    await joystick(-50, 0);
    await p.locator(".results").waitFor({ timeout: 5000 });
    await stop();
    assert.equal((await read()).wins, 2);
    await p.locator(".offer").first().tap();
    assert.equal((await read()).gun, 2);
    await p.getByText("Урон +7").tap();
    assert.equal((await read()).skills[0], 1);
    await p.locator(".next button").tap();
    await p.locator(".results").waitFor({ state: "hidden" });
    assert.equal((await read()).job, 2);
    const trigger = await p.locator(".fire").boundingBox();
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: trigger.x + 35, y: trigger.y + 35 }],
    });
    await p.locator(".results").waitFor({ timeout: 8000 });
    await stop();
    assert.equal((await read()).story, 3);
    assert((await read()).kills >= 3);
    console.log("Touch delivery, chase, upgrades, combat OK");
    await p.locator(".results header button").tap();
    await p.locator(".dock button").nth(2).click();
    const before = (await read()).money;
    assert(before >= 95);
    console.log("Balance after combat", before);
    await p.getByText("$95", { exact: true }).click();
    assert.equal((await read()).money, before - 95);
    await p.locator(".back").click();
    await p.getByText("Настройки").click();
    let download = p.waitForEvent("download");
    await p.getByText("Экспорт").click();
    let file = await (await download).path();
    await p.evaluate(() => localStorage.clear());
    await p.locator("input[type=file]").setInputFiles(file);
    await p.waitForTimeout(650);
    assert.equal((await read()).money, before - 95);
    await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
    await p.context().setOffline(true);
    await p.reload();
    await p.waitForTimeout(1000);
    await p.locator("#world").waitFor({ timeout: 3000 });
    console.log("offline OK");
  } finally {
    await b.close();
  }
})();
