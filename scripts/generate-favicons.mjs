import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import toIco from "to-ico";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const source = path.join(root, "public", "bella-favicon.png");
const appDir = path.join(root, "app");

async function buildVariant(size) {
  let pipeline = sharp(source).resize(size, size, {
    fit: "cover",
    position: size <= 32 ? "attention" : "centre",
    kernel: sharp.kernel.lanczos3,
  });

  if (size <= 32) {
    pipeline = pipeline
      .modulate({ saturation: 1.2, brightness: 1.05 })
      .linear(1.18, -(128 * 0.12));
  }

  if (size <= 16) {
    pipeline = pipeline.sharpen({ sigma: 1.4, m1: 1.4, m2: 0.7 });
  } else {
    pipeline = pipeline.sharpen({ sigma: 0.5 });
  }

  return pipeline.png({ compressionLevel: 9, quality: 100 }).toBuffer();
}

async function main() {
  await fs.access(source);

  const icon512 = await sharp(source)
    .resize(512, 512, {
      fit: "cover",
      position: "centre",
      kernel: sharp.kernel.lanczos3,
    })
    .sharpen({ sigma: 0.35 })
    .png({ compressionLevel: 9, quality: 100 })
    .toBuffer();

  const apple180 = await buildVariant(180);
  // to-ico produces broken multi-resolution ICOs above 32px for this source image.
  const faviconSizes = [16, 32];
  const faviconPngs = await Promise.all(faviconSizes.map(buildVariant));
  const faviconIco = await toIco(faviconPngs);

  await Promise.all([
    fs.writeFile(path.join(appDir, "icon.png"), icon512),
    fs.writeFile(path.join(appDir, "apple-icon.png"), apple180),
    fs.writeFile(path.join(appDir, "favicon.ico"), faviconIco),
    fs.writeFile(path.join(root, "public", "favicon.ico"), faviconIco),
  ]);

  console.log("Generated app/icon.png (512x512)");
  console.log("Generated app/apple-icon.png (180x180)");
  console.log(`Generated app/favicon.ico (${faviconSizes.join(", ")}px)`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
