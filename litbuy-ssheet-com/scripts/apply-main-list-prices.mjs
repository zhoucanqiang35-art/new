import { readFile, rename, writeFile } from 'node:fs/promises';

const cataloguePath = new URL('../public/data/findspreadsheet-export.json', import.meta.url);
const updatePath = new URL('./main-list-price-refresh.json', import.meta.url);
const catalogue = JSON.parse(await readFile(cataloguePath, 'utf8'));
const update = JSON.parse(await readFile(updatePath, 'utf8'));

if (Date.parse(catalogue.exportedAt) < Date.parse(update.exportedAt)) {
  const products = new Map(catalogue.products.map((product) => [product.id, product]));
  for (const [id, [weidianId, price]] of Object.entries(update.products)) {
    const product = products.get(id);
    if (!product || product.weidianId !== weidianId || !/^\d+(\.\d+)?$/.test(price)) {
      throw new Error(`Main catalogue price could not be matched for product ${id}`);
    }
    product.price = price;
  }
  for (const [id, [weidianId, name]] of Object.entries(update.names ?? {})) {
    const product = products.get(id);
    if (!product || product.weidianId !== weidianId || !name) {
      throw new Error(`Main catalogue name could not be matched for product ${id}`);
    }
    product.name = name;
  }
  catalogue.exportedAt = update.exportedAt;
  const temporaryPath = new URL('./findspreadsheet-export.json.next', cataloguePath);
  await writeFile(temporaryPath, `${JSON.stringify(catalogue)}\n`);
  await rename(temporaryPath, cataloguePath);
  console.log(`Applied ${Object.keys(update.products).length} updated main catalogue prices and ${Object.keys(update.names ?? {}).length} names.`);
}
