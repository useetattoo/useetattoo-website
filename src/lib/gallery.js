import fs from 'node:fs';
import path from 'node:path';

const IMG = /\.(webp|jpe?g|png)$/i;
const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });

// Reads every image in public<dir> at build time and returns web paths.
// Auto-populates galleries from whatever assets are present, drop files in, they appear.
export function gallery(dir, { exclude = [] } = {}) {
  const abs = path.join(process.cwd(), 'public', dir);
  let files = [];
  try {
    files = fs.readdirSync(abs).filter((f) => IMG.test(f) && !exclude.some((x) => f.includes(x)));
  } catch {
    return [];
  }
  return files.sort(natural).map((f) => `${dir}/${f}`);
}

// Pixel size of an image in public/, read from the file header at build time (WebP, PNG, JPEG).
// Returns { width, height } to spread onto an <img>, or {} when the size cannot be read.
// With these attributes the browser reserves the right space before a lazy image has loaded,
// so a column gallery keeps its layout while scrolling (without them the images jumped
// between columns each time one finished loading).
const sizeCache = new Map();
export function imgSize(webPath) {
  if (sizeCache.has(webPath)) return sizeCache.get(webPath);
  let out = {};
  try {
    const b = fs.readFileSync(path.join(process.cwd(), 'public', webPath));
    let w = 0, h = 0;
    if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
      const kind = b.toString('ascii', 12, 16);
      if (kind === 'VP8 ') { w = b.readUInt16LE(26) & 0x3fff; h = b.readUInt16LE(28) & 0x3fff; }
      else if (kind === 'VP8L') { const n = b.readUInt32LE(21); w = (n & 0x3fff) + 1; h = ((n >>> 14) & 0x3fff) + 1; }
      else if (kind === 'VP8X') { w = b.readUIntLE(24, 3) + 1; h = b.readUIntLE(27, 3) + 1; }
    } else if (b[0] === 0x89 && b.toString('ascii', 1, 4) === 'PNG') {
      w = b.readUInt32BE(16); h = b.readUInt32BE(20);
    } else if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i + 9 < b.length) {
        if (b[i] !== 0xff) { i += 1; continue; }
        const m = b[i + 1];
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) { h = b.readUInt16BE(i + 5); w = b.readUInt16BE(i + 7); break; }
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
    if (w > 0 && h > 0) out = { width: w, height: h };
  } catch {
    out = {};
  }
  sizeCache.set(webPath, out);
  return out;
}
