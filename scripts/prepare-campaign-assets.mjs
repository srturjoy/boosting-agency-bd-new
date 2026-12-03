import fs from "fs";
import path from "path";

const rootDir = process.cwd();
const mapFile = path.join(rootDir, "scripts", "campaign-images-map.json");
const mediaDir = path.join(rootDir, ".aistudio", "artifacts", "brain", "f1d49a8d-c516-4a7f-8e63-81b182330436", ".tempmediaStorage");

if (!fs.existsSync(mapFile)) {
  console.warn("⚠️ [ASSETS] campaign-images-map.json not found, skipping sync.");
  process.exit(0);
}

const map = JSON.parse(fs.readFileSync(mapFile, "utf8"));
const totalEntries = Object.keys(map).length;
console.log(`🚀 [ASSETS] Preparing ${totalEntries} campaign screenshot WebP images...`);

let synced = 0;
let fromPublic = 0;
let fromMediaConverted = 0;

async function run() {
  let sharpMod = null;
  try {
    sharpMod = (await import("sharp")).default;
  } catch {
    sharpMod = null;
  }

  for (const [urlPath, mediaFilename] of Object.entries(map)) {
    const publicRelPath = urlPath.startsWith("/") ? urlPath.slice(1) : urlPath;
    const publicDest = path.join(rootDir, "public", publicRelPath);
    const outDest = path.join(rootDir, "out", publicRelPath);
    const mediaSrc = path.join(mediaDir, mediaFilename);

    fs.mkdirSync(path.dirname(publicDest), { recursive: true });

    let srcBuffer = null;

    if (fs.existsSync(publicDest)) {
      srcBuffer = fs.readFileSync(publicDest);
      fromPublic++;
    } else if (fs.existsSync(mediaSrc)) {
      if (urlPath.endsWith(".webp") && sharpMod) {
        srcBuffer = await sharpMod(mediaSrc).webp({ quality: 82 }).toBuffer();
      } else {
        srcBuffer = fs.readFileSync(mediaSrc);
      }
      fs.writeFileSync(publicDest, srcBuffer);
      fromMediaConverted++;
    }

    if (srcBuffer) {
      const outDir = path.join(rootDir, "out");
      if (fs.existsSync(outDir)) {
        fs.mkdirSync(path.dirname(outDest), { recursive: true });
        if (!fs.existsSync(outDest) || fs.statSync(outDest).size !== srcBuffer.length) {
          fs.writeFileSync(outDest, srcBuffer);
        }
      }
      synced++;
    } else {
      console.warn(`⚠️ [ASSETS] Source missing for ${urlPath}`);
    }
  }

  console.log(`✅ [ASSETS] Verified & synced ${synced}/${totalEntries} WebP screenshots (${fromPublic} verified from public/, ${fromMediaConverted} restored via Sharp).`);
}

run().catch((err) => {
  console.error("❌ [ASSETS] Failed:", err);
  process.exit(1);
});
