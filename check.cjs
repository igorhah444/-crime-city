require("esbuild").buildSync({
  entryPoints: ["check.ts"],
  bundle: true,
  platform: "node",
  outfile: "/tmp/cc-check.cjs",
});
global.setInterval = () => 0;
require("/tmp/cc-check.cjs");
