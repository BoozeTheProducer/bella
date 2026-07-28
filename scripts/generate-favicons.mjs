import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import toIco from "to-ico";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const source = path.join(root, "public", "bella-favicon.webp");
const appDir = path.join(root, "app");

function fromSource(size) {
  return sharp(source).resize(size, size, {
    fit: "cover",
    position: "centre",
    kernel: sharp.kernel.lanczos3,
  });
}

async function main() {
  await fs.access(source);

  const [icon48, favicon16, favicon32, apple180] = await Promise.all([
    sharp(source)
      .png({ compressionLevel: 9, quality: 100 })
      .toBuffer(),
    fromSource(16)
      .png({ compressionLevel: 9, quality: 100 })
      .toBuffer(),
    fromSource(32)
      .png({ compressionLevel: 9, quality: 100 })
      .toBuffer(),
    fromSource(180)
      .png({ compressionLevel: 9, quality: 100 })
      .toBuffer(),
  ]);

  const faviconIco = await toIco([favicon16, favicon32, icon48]);

  await Promise.all([
    fs.writeFile(path.join(appDir, "icon.png"), icon48),
    fs.writeFile(path.join(appDir, "apple-icon.png"), apple180),
    fs.writeFile(path.join(root, "public", "favicon.ico"), faviconIco),
  ]);

  console.log("Source: public/bella-favicon.webp");
  console.log("Generated app/icon.png (48x48)");
  console.log("Generated app/apple-icon.png (180x180)");
  console.log("Generated public/favicon.ico (16, 32, 48px)");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
