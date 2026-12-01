const size = 8;
const recordSize = 86;

function imageVector(image) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const context = canvas.getContext("2d");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, 64, 64);
  const ratio = 64 / Math.max(image.naturalWidth, image.naturalHeight);
  const width = image.naturalWidth * ratio, height = image.naturalHeight * ratio;
  context.drawImage(image, (64 - width) / 2, (64 - height) / 2, width, height);
  const tiny = document.createElement("canvas");
  const pixels = (side) => {
    tiny.width = tiny.height = side;
    const drawing = tiny.getContext("2d", { willReadFrequently: true });
    drawing.drawImage(canvas, 0, 0, side, side);
    return drawing.getImageData(0, 0, side, side).data;
  };
  const vector = new Uint8Array(112);
  const gray = pixels(size);
  for (let i = 0; i < 64; i++) {
    const j = i * 4;
    vector[i] = Math.round(.299 * gray[j] + .587 * gray[j + 1] + .114 * gray[j + 2]);
  }
  const rgb = pixels(4);
  for (let i = 0; i < 48; i++) vector[64 + i] = rgb[Math.floor(i / 3) * 4 + i % 3];
  return vector;
}

let inputs;

function loadInputs() {
  inputs ??= Promise.all([
    fetch("/data/index.json").then(response => {
      if (!response.ok) throw new Error("Catalog unavailable");
      return response.json();
    }),
    fetch("/data/image-search-pages-v3.json").then(response => {
      if (!response.ok) throw new Error("Site image index unavailable");
      return response.json();
    }),
    fetch("/data/image-features-v3.bin").then(async response => {
      if (!response.ok) throw new Error("Image index unavailable");
      const index = new Uint8Array(await response.arrayBuffer());
      if (!index.length || index.length % recordSize !== 0) throw new Error("Invalid image index");
      return index;
    }),
  ]).catch(error => { inputs = undefined; throw error; });
  return inputs;
}

async function siteImageHash(file) {
  if (!file || !globalThis.crypto?.subtle) return '';
  const digest = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

export async function searchImage(image, file) {
  const query = imageVector(image);
  const [[rows, siteImages, index], hash] = await Promise.all([loadInputs(), siteImageHash(file)]);
  const positions = new Map(rows.flatMap((row, index) => /^\d{6,16}$/.test(row[1]) ? [[Number(row[0]), index]] : []));
  const scores = new Float32Array(rows.length).fill(Infinity);
  const pages = [];

  for (let start = 0; start < index.length; start += recordSize) {
    const id = index[start] | (index[start + 1] << 8);
    const row = positions.get(id);
    const page = siteImages[id];
    if (row === undefined && !page) continue;
    let gray = 0, color = 0, available = 0, bits = 0;
    // The shared catalog stores 112 values at six bits per value, in 84 bytes.
    for (let i = 0, next = start + 2; i < query.length; i++) {
      if (bits < 6) {
        available = (available << 8) | index[next++];
        bits += 8;
      }
      bits -= 6;
      const value = ((available >> bits) & 63) * 4 + 2;
      const delta = Math.abs(query[i] - value);
      if (i < 64) gray += delta;
      else color += delta;
    }
    const score = gray / 64 * .55 + color / 48 * .45;
    if (page && (page.sha256 === hash || score < 9)) pages.push({ ...page, score: page.sha256 === hash ? -1 : score });
    if (row !== undefined && score < scores[row]) scores[row] = score;
  }

  const ranked = Array.from(scores, (score, row) => ({ score, row }))
    .filter(({ score }) => Number.isFinite(score))
    .sort((first, second) => first.score - second.score);
  const matches = [];
  const matchedIds = new Set();
  for (const {row} of ranked) {
    const product = rows[row];
    if (matchedIds.has(product[1])) continue;
    matchedIds.add(product[1]);
    matches.push(product);
    if (matches.length === 24) break;
  }
  pages.sort((first, second) => first.score - second.score);
  return { matches, pages, compared: index.length / recordSize };
}
