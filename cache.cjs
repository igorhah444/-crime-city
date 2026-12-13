const fs = require("fs"),
  files = [
    "./",
    ...fs
      .readdirSync("dist", { recursive: true })
      .filter((f) => fs.statSync("dist/" + f).isFile())
      .map((f) => "./" + f),
  ];
fs.writeFileSync(
  "dist/sw.js",
  `const key='crime-'+self.registration.scope+'-'+${Date.now()}
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(${JSON.stringify(files)}.map(url=>new Request(url,{cache:"reload"})))))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('crime-'+self.registration.scope+'-')&&k!==key).map(k=>caches.delete(k)))))
self.onfetch=e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(key).then(c=>c.match(e.request,{ignoreVary:true})).then(r=>r||fetch(e.request)))}`,
);
