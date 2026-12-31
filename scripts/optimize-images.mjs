import sharp from "sharp";
import { mkdirSync, renameSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const IMG = "C:/Users/Usuario/Downloads/Pagina de Aleman/assets/img";
const SOURCE = join(IMG, "source");
mkdirSync(SOURCE, { recursive: true });

const jobs = [
  { file: "logo-afiliados-alma.png", out: "logo-afiliados-alma.webp", resize: 256 },
  { file: "inventario-curso.png", out: "inventario-curso.webp" },
  { file: "bono-acceso-dispositivos.png", out: "bono-acceso-dispositivos.webp" },
  { file: "bono-membresia-vitalicia.png", out: "bono-membresia-vitalicia.webp" },
  { file: "bono-guias-plantillas.png", out: "bono-guias-plantillas.webp" },
];

const fmt = (n) => (n / 1024).toFixed(1) + " KB";
let totalIn = 0;
let totalOut = 0;

for (const j of jobs) {
  const src = join(IMG, j.file);
  if (!existsSync(src)) {
    console.log("SALTA (no existe):", j.file);
    continue;
  }
  const inSize = statSync(src).size;
  let pipeline = sharp(src);
  if (j.resize) pipeline = pipeline.resize(j.resize, j.resize, { fit: "inside", withoutEnlargement: true });
  const outPath = join(IMG, j.out);
  await pipeline.webp({ quality: 82, effort: 6 }).toFile(outPath);
  const outSize = statSync(outPath).size;
  totalIn += inSize;
  totalOut += outSize;
  console.log(`${j.file.padEnd(32)} ${fmt(inSize).padStart(9)} -> ${j.out.padEnd(32)} ${fmt(outSize).padStart(9)}  (-${Math.round((1 - outSize / inSize) * 100)}%)`);

  // el original pasa a source/ (no se sirve en produccion)
  renameSync(src, join(SOURCE, j.file));
}

// Favicon y icono de pantalla de inicio desde el logo original
const logoSrc = join(SOURCE, "logo-afiliados-alma.png");
if (existsSync(logoSrc)) {
  await sharp(logoSrc).resize(64, 64, { fit: "contain", background: "#FFFFFF" }).png({ compressionLevel: 9 }).toFile(join(IMG, "favicon.png"));
  await sharp(logoSrc).resize(180, 180, { fit: "contain", background: "#FFFFFF" }).png({ compressionLevel: 9 }).toFile(join(IMG, "apple-touch-icon.png"));
  console.log("\nfavicon.png y apple-touch-icon.png generados desde el logo original");
}

console.log(`\nTotal PNG de origen: ${fmt(totalIn)}  ->  Total WebP: ${fmt(totalOut)}  (ahorro ${fmt(totalIn - totalOut)})`);
