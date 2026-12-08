// Render the vending composition "Video" (03_vending_kembalian_pas, flat 2D SVG,
// 1080x1920 @30fps) to JPEG frames with @remotion/renderer renderFrames.
// Usage: node scripts/render-frames-vending.mjs <outDir> <frameRange> [scale]
//   frameRange: "start-end" inclusive, e.g. "25-34" (test) or "0-124" (chunk)
//   scale: output size multiplier, e.g. 1 (1080x1920).
// Composition rendered is always "Video".
import fs from "node:fs";
import path from "node:path";
import { globSync } from "node:fs";
import { bundle } from "@remotion/bundler";
import { renderFrames, selectComposition } from "@remotion/renderer";

const remTmp = process.env.REMOTION_TMP || path.resolve("remotion-tmp");
fs.mkdirSync(remTmp, { recursive: true });
process.env.TEMP = process.env.TMP = process.env.REMOTION_TMP = remTmp;

const outDir = path.resolve(process.argv[2] || "out/kit/frames");
const frameRange = process.argv[3] ? process.argv[3].split("-").map(Number) : undefined;
const scale = process.argv[4] ? Number(process.argv[4]) : 1;
fs.mkdirSync(outDir, { recursive: true });

const browserExecutable =
  process.env.CHROME_EXECUTABLE ||
  globSync("node_modules/.remotion/chrome-headless-shell/**/chrome-headless-shell")[0];
if (!browserExecutable) {
  console.error("no chrome-headless-shell found: run `npx remotion browser ensure` or set CHROME_EXECUTABLE");
  process.exit(1);
}
console.log("browser:", browserExecutable);

const chromiumOptions = {
  gl: "swangle",
  flags: { "enable-unsafe-swiftshader": true, "disable-dev-shm-usage": true },
};

console.log("Bundling...");
const serveUrl = await bundle({
  entryPoint: path.resolve("src/index.tsx"),
  publicDir: path.resolve("public"),
});

console.log("Selecting composition Video...");
const composition = await selectComposition({
  serveUrl,
  id: "Video",
  browserExecutable,
  chromiumOptions,
  inputProps: {},
});
console.log(
  "composition:",
  composition.id,
  composition.width + "x" + composition.height,
  composition.durationInFrames + "f @" + composition.fps + "fps",
  "scale:",
  scale,
  "-> output:",
  Math.round(composition.width * scale) + "x" + Math.round(composition.height * scale),
);

const t0 = Date.now();
console.log(
  `Rendering frames ${frameRange ? frameRange[0] + ".." + frameRange[1] : "all"} -> ${outDir} ...`,
);
await renderFrames({
  composition,
  serveUrl,
  outputDir: outDir,
  imageFormat: "jpeg",
  jpegQuality: 85,
  scale,
  concurrency: 2,
  frameRange,
  browserExecutable,
  chromiumOptions,
  inputProps: {},
  timeoutInMilliseconds: 600000,
  onProgress: ({ renderedFrames, progress }) => {
    if (renderedFrames % 10 === 0 || progress === 1) {
      const el = ((Date.now() - t0) / 1000).toFixed(0);
      console.log(
        `Progress: ${(progress * 100).toFixed(1)}% (rendered ${renderedFrames}/${composition.durationInFrames}, ${el}s elapsed)`,
      );
    }
  },
});
console.log(`Frames done in ${((Date.now() - t0) / 1000).toFixed(1)}s -> ${outDir}`);
