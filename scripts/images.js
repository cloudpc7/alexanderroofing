// "npm run images". Makes small, fast versions of the pictures in src/assets/originals, for <Picture>.
// Each picture is saved as AVIF and WebP in several widths, so a phone never downloads a desktop-sized file.
// The size is in the file's name, such as hammer-640x274.avif. A picture is never made larger than its original.
// It also makes the picture that shows with a shared link, and the icons of the browser tab and the home screen.
import { mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join, parse } from 'node:path';
import { faHouse } from '@fortawesome/free-solid-svg-icons';
import sharp from 'sharp';
import { site } from '../src/constants/seo.js';

const FROM = 'src/assets/originals';
const TO = 'src/assets/optimized';
const WIDTHS = [160, 320, 640, 960, 1280, 1920];
const MAX_WIDTH = WIDTHS.at(-1);
const FORMATS = { avif: { quality: 50 }, webp: { quality: 75 } };
const READABLE = /\.(jpe?g|png|webp|avif|tiff?)$/i;

const SHARE = { file: join('public', site.image), photo: 'home-with-finished-roof.png', width: 1200, height: 630 };
const ICONS = { 'public/favicon-48.png': 48, 'public/apple-touch-icon.png': 180 };

const getName = (file) => parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const toKB = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

async function optimize(file) {
  const source = join(FROM, file);
  const name = getName(file);
  // autoOrient turns phone photos the right way up. Saving also leaves out the place where a photo was taken.
  const picture = sharp(source).autoOrient();
  const { autoOrient: { width } } = await picture.metadata();
  // Leaves out a width that is almost the same as the original's.
  const largest = Math.min(width, MAX_WIDTH);
  const widths = [...WIDTHS.filter((size) => size < largest * 0.9), largest];

  // A new original can have another shape, so the files of the old one have to go.
  const outdated = new RegExp(`^${name}-\\d+x\\d+\\.(avif|webp)$`);
  for (const old of (await readdir(TO)).filter((item) => outdated.test(item))) await rm(join(TO, old));

  const sizes = await Promise.all(
    widths.flatMap((size) =>
      Object.entries(FORMATS).map(async ([format, options]) => {
        const { data, info } = await picture.clone().resize(size)[format](options).toBuffer({ resolveWithObject: true });
        await writeFile(join(TO, `${name}-${info.width}x${info.height}.${format}`), data);
        return info.size;
      }),
    ),
  );
  const { size } = await stat(source);
  console.log(`${name}: ${toKB(size)} became ${toKB(Math.min(...sizes))} to ${toKB(Math.max(...sizes))}, in ${widths.length} widths`);
}

async function makeSharePicture() {
  const { file, photo, width, height } = SHARE;
  await mkdir(dirname(file), { recursive: true });
  const { size } = await sharp(join(FROM, photo)).resize(width, height).jpeg({ quality: 82, mozjpeg: true }).toFile(file);
  console.log(`${file}: ${toKB(size)}`);
}

// A black house on yellow, because the business has no logo in the design yet. The house takes up 60% of the square.
async function makeIcons() {
  const [width, height, , , shape] = faHouse.icon;
  const side = Math.max(width, height) / 0.6;
  const drawing = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${side} ${side}">
    <rect width="${side}" height="${side}" fill="#ffc400"/>
    <path transform="translate(${(side - width) / 2} ${(side - height) / 2})" d="${shape}"/>
  </svg>`;
  for (const [file, size] of Object.entries(ICONS)) {
    await sharp(Buffer.from(drawing), { density: 300 }).resize(size, size).png().toFile(file);
    console.log(`${file}: ${size} x ${size}`);
  }
}

await mkdir(TO, { recursive: true });
const files = (await readdir(FROM)).filter((file) => !file.startsWith('.'));
const names = files.filter((file) => READABLE.test(file)).map(getName);
const double = names.find((name, index) => names.indexOf(name) !== index);
if (double) throw new Error(`Two pictures are called "${double}". Rename one of them.`);

for (const file of files) {
  if (READABLE.test(file)) await optimize(file);
  else console.warn(`Skipped ${file}. Save it as a JPG or PNG first.`);
}
await Promise.all([makeSharePicture(), makeIcons()]);
