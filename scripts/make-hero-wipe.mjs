/**
 * Baut das Bildpaar für den Wisch-Effekt im Hero (wipe-dreckig / wipe-sauber)
 * aus den beiden Bürobildern in src/pics.
 *
 * Das dreckige Bild ist minimal gestaucht aufgenommen. Es wird deshalb leicht
 * gestreckt und verschoben, damit beim Wischen keine Kanten springen. Die Werte
 * sind für genau dieses Bildpaar gemessen; bei neuen Bildern anpassen.
 */
import path from "node:path";
import sharp from "sharp";

const PICS = path.resolve("src/pics");
const OUT = path.resolve("public/images");
const W = 1368; // 16:11, der breiteste Ausschnitt auf der Seite; der rechte Rand fällt weg
const H = 941;

const pair = {
  "wipe-dreckig": sharp(path.join(PICS, "buero-dreckig.webp"))
    .resize(1680, 956, { fit: "fill" })
    .extract({ left: 2, top: 3, width: W, height: H }),
  "wipe-sauber": sharp(path.join(PICS, "buero-sauber.webp")).extract({ left: 0, top: 0, width: W, height: H }),
};

for (const [name, source] of Object.entries(pair)) {
  const buffer = await source.png().toBuffer();
  for (const width of [800, W]) {
    const file = path.join(OUT, width === W ? name : `${name}-${width}`);
    const img = sharp(buffer).resize({ width });
    await Promise.all([
      img.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(`${file}.jpg`),
      img.clone().webp({ quality: 80 }).toFile(`${file}.webp`),
      img.clone().avif({ quality: 58 }).toFile(`${file}.avif`),
    ]);
  }
  console.log("geschrieben:", name);
}
