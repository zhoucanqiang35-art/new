// official-product.js
function linkPhoto(value) {
  if (!value || typeof value !== "string") return "";
  try {
    const url = new URL(value, "https://www.usfans.com");
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}
var amount = (value) => Number(value) > 0 ? Number(value) : null;
function parseOfficialOptions(data) {
  const offers = (data?.skuList || []).map((sku) => ({
    values: (sku.valueIds || []).map((value) => String(value).split(":").at(-1)),
    img: linkPhoto(sku.imgUrl),
    available: sku.stock == null || Number(sku.stock) !== 0,
    usd: amount(sku.convertedDiscountPrice) || amount(sku.convertedPrice),
    cny: amount(sku.discountPrice) || amount(sku.price)
  }));
  const availability = /* @__PURE__ */ new Map();
  for (const offer of offers) {
    for (const value of offer.values) {
      availability.set(value, availability.get(value) || false || offer.available);
    }
  }
  const options = (data?.properties || []).filter((group) => group.valuesList?.length).map((group) => {
    const name = group.propNameEn || group.propName;
    const isVisual = /style|colour|color|款式|颜色|顏色|型号|型號/i.test([name, group.propName].join(" "));
    return {
      name,
      localName: group.propName,
      values: group.valuesList.map((value) => {
        const id = String(value.valueId);
        const skuPhoto = isVisual ? offers.find((offer) => offer.img && offer.values.includes(id))?.img : "";
        return {
          id,
          name: value.valueNameEn || value.valueName,
          localName: value.valueName,
          image: linkPhoto(value.picUrl) || skuPhoto || "",
          unavailable: availability.get(id) === false
        };
      })
    };
  });
  return {
    options,
    skus: offers.filter((offer) => offer.available).map(({ values, usd, cny }) => ({ values, usd, cny }))
  };
}
function matchesListing(data, channel, itemId) {
  return String(data?.goodsId) === itemId && (data.channel == null || String(data.channel) === channel);
}
function officialGallery(data) {
  const images = Array.isArray(data?.images) ? data.images : [];
  return [...new Set(images.map(linkPhoto).filter(Boolean))];
}

// _worker.js
var main = "https://findspreadsheet.com";
var official = "https://www.usfans.com";
var qcMirror = "https://usfanssss.com";
var categoryNames = /* @__PURE__ */ new Set(["shoes", "jackets", "t-shirts", "hoodies-sweaters", "pants-shorts", "headwear", "accessories", "electronics", "jersey", "other-stuff", "ShortSets"]);
var catalogPromise;
var json = (data, status = 200, seconds = 0) => Response.json(data, {
  status,
  headers: { "Cache-Control": seconds ? "public, max-age=" + seconds : "no-store" }
});
async function asset(env, url, name) {
  const response = await env.ASSETS.fetch(new Request(new URL("/data/" + name, url)));
  if (!response.ok) throw new Error("Catalog data could not be loaded");
  return response.json();
}
function getCatalog(env, url) {
  catalogPromise ??= asset(env, url, "index.json").then((rows) => rows.sort((first, second) => Number(second[0]) - Number(first[0]))).catch((error) => {
    catalogPromise = void 0;
    throw error;
  });
  return catalogPromise;
}
async function upstream(url, ttl = 300, extraHeaders = {}, timeout = 5500) {
  const response = await fetch(url, {
    headers: { Accept: "application/json", Language: "en", Currency: "USD", ...extraHeaders },
    signal: AbortSignal.timeout(timeout),
    cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": ttl, "400-599": 0 } }
  });
  if (!response.ok) throw new Error("Upstream unavailable");
  return response.json();
}
function photo(value, base = main) {
  if (!value || typeof value !== "string") return "";
  try {
    const url = new URL(value, base);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}
var photos = (values) => [...new Set(values.map((value) => photo(value)).filter(Boolean))];
var price = (value) => Number(value) > 0 ? Number(value) : null;
function purchaseLink(candidate, itemId) {
  if (candidate) {
    const match = candidate.match(/^https:\/\/(?:www\.)?usfans\.com\/product\/(\d{1,2})\/(\d{6,16})(?:[/?#]|$)/);
    if (match) return [match[1], match[2]];
  }
  return /^\d{6,16}$/.test(itemId || "") ? ["3", itemId] : [];
}
var savedListings = /* @__PURE__ */ new Set(["7528003957", "7866912355", "7868781997"]);
async function officialProduct(channel, itemId, env, url) {
  if (!itemId) return null;
  const params = new URLSearchParams({ channel, goodsId: itemId });
  try {
    const data = (await upstream(official + "/api/goods/info?" + params, 300, { Origin: url.origin }, 3400)).data;
    if (matchesListing(data, channel, itemId) && (data.properties?.length || !savedListings.has(itemId))) return data;
  } catch {
  }
  if (channel === "3" && savedListings.has(itemId)) {
    const data = (await asset(env, url, "usfans-" + itemId + ".json").catch(() => ({}))).data;
    if (matchesListing(data, channel, itemId)) return data;
  }
  return null;
}
function catalogRow([id, item, title, source, image, cny, usd]) {
  return { id, title: String(title || item || id).trim(), image: photo(image), source, item, cny, usd };
}
async function search(url, env) {
  const query = (url.searchParams.get("q") || "").trim().slice(0, 140);
  const category = url.searchParams.get("category") || "";
  if (category && !categoryNames.has(category)) return json({ error: "category" }, 404);
  const item = query.match(/(?:itemID=|\/product\/\d+\/)(\d{6,16})/i)?.[1] || (/^\d{6,16}$/.test(query) ? query : "");
  const terms = (item || query).toLowerCase().split(/\s+/).filter(Boolean);
  const rows = (await getCatalog(env, url)).filter(([id, number, title, source]) => {
    if (category && !source.startsWith("/" + category + "/")) return false;
    const haystack = [title, source.replace(/-/g, " "), id, number].join(" ").toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
  if (!rows.length && item && !category) {
    const data = await officialProduct("3", item, env, url);
    if (data) {
      const offers = (data.skuList || []).filter((sku) => sku.stock !== 0).map((sku) => price(sku.convertedDiscountPrice) || price(sku.convertedPrice)).filter(Boolean);
      const usd = offers.length ? Math.min(...offers) : price(data.convertedPrice);
      rows.push([item, item, data.titleEn || data.title, "", data.images?.[0], price(data.price), usd]);
    }
  }
  const page = Math.min(600, Math.max(1, Number.parseInt(url.searchParams.get("page"), 10) || 1));
  const size = 24;
  return json({ products: rows.slice((page - 1) * size, page * size).map(catalogRow), page, total: rows.length, more: rows.length > page * size }, 200, 180);
}
async function product(url, env) {
  const id = url.searchParams.get("id") || "";
  if (!/^\d{1,16}$/.test(id)) return json({ error: "product" }, 404);
  const row = (await getCatalog(env, url)).find((record2) => record2[0] === id || record2[1] === id);
  const record = row ? catalogRow(row) : null;
  const [channel, item] = purchaseLink(null, record ? record.item : id);
  const [data, pack, backup] = await Promise.all([
    officialProduct(channel, item, env, url),
    record ? asset(env, url, "details-" + Number(record.id) % 16 + ".json").catch(() => ({})) : {},
    item ? asset(env, url, "snapshot.json").then((records) => records[item]).catch(() => null) : null
  ]);
  const listingPhotos = pack[record?.id]?.[1] || [];
  if (!record && !data) return json({ error: "product" }, 404);
  const { options: officialOptions, skus } = parseOfficialOptions(data);
  const backupGroups = [["Style", backup?.styles], ["Size", backup?.sizes?.map((size) => [size, ""])]];
  const options = officialOptions.length ? officialOptions : backupGroups.filter(([, values]) => values?.length).map(([name, values]) => ({
    name,
    values: values.map(([name2, image], index) => ({ id: String(index), name: name2, image: photo(image) }))
  }));
  const prices = skus.map((sku) => sku.usd).filter(Boolean);
  const officialImages = officialGallery(data);
  const gallery = officialImages.length ? officialImages : photos(backup?.gallery?.length ? backup.gallery : [...listingPhotos, record?.image]);
  return json({
    id: record?.id || item,
    item,
    channel,
    source: record?.source,
    title: record?.title || data.titleEn || data.title,
    originalTitle: data?.title,
    gallery,
    options,
    skus,
    liveMedia: Boolean(data && officialImages.length && (officialOptions.length || !data.skuList?.length)),
    usd: prices.length ? Math.min(...prices) : price(data?.convertedPrice) || price(record?.usd),
    range: prices.length ? Math.min(...prices) !== Math.max(...prices) : false,
    cny: record?.cny || price(data?.price),
    buy: item ? official + "/product/" + channel + "/" + item : "",
    listing: record?.source ? new URL(record.source, main).href : ""
  }, 200, 120);
}
var qcItemId = /^\d{6,16}$/;
var qcPhotoId = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;
var qcShardSize = 24;
var qcImport;
var qcArchive;
function importedQcIndex(env, url) {
  qcImport ??= asset(env, url, "qc-import-index.json").catch(() => {
    qcImport = void 0;
    return {};
  });
  return qcImport;
}
async function archivedQcImages(id, env, url) {
  qcArchive ??= asset(env, url, "qc-archive.json").catch(() => {
    qcArchive = void 0;
    return {};
  });
  const { commit, records } = await qcArchive;
  const files = records?.[id];
  if (!files?.length || !/^[a-f0-9]{40}$/.test(commit)) return [];
  const origin = "https://raw.githubusercontent.com/zhoucanqiang35-art/new-2/" + commit + "/loongbuyfindsheet-com/public/assets/qc-cache/";
  return files.filter((file) => /^[a-f0-9]{20}\.webp$/.test(file)).map((file) => origin + file);
}
async function qcMedia(url, env) {
  const id = url.searchParams.get("item") || "";
  const key = url.searchParams.get("key") || "";
  if (!qcItemId.test(id) || !qcPhotoId.test(key)) return new Response(null, { status: 404 });
  const index = (await importedQcIndex(env, url))[id]?.indexOf(key) ?? -1;
  if (index < 0) return new Response(null, { status: 404 });
  const shard = await asset(env, url, "qc-import-" + id + "-" + Math.floor(index / qcShardSize) + ".json");
  if (!shard[key]) return new Response(null, { status: 404 });
  const bytes = Uint8Array.from(atob(shard[key]), (character) => character.charCodeAt(0));
  return new Response(bytes, { headers: {
    "Content-Type": "image/webp",
    "Cache-Control": "public, max-age=86400",
    "X-Content-Type-Options": "nosniff"
  } });
}
async function qc(url, env) {
  const id = url.searchParams.get("item") || "";
  if (!qcItemId.test(id)) return json({ error: "product" }, 404);
  const imported = (await importedQcIndex(env, url))[id];
  if (imported?.length) {
    const images = imported.map((key) => "/api/qc-media?" + new URLSearchParams({ item: id, key }));
    return json({ images, status: "ready" }, 200, 120);
  }
  const archived = await archivedQcImages(id, env, url);
  if (archived.length) return json({ images: archived, status: "ready" }, 200, 120);
  let status = "unavailable";
  try {
    const data = await upstream(main + "/qcradar-qc.php?item=" + id, 120, {}, 3500);
    if (String(data.itemId) === id && data.platform === "weidian") {
      status = ["pending", "none"].includes(data.status) ? data.status : status;
      if (data.status === "ready") {
        const images = photos((data.images || []).filter((image) => !image.isVideo && !image.mimeType?.startsWith("video/")).map((image) => image.display));
        if (images.length) return json({ images, status: "ready" }, 200, 120);
      }
    }
  } catch {
  }
  const saved = status === "none" ? {} : await asset(env, url, "qc-thumbnails.json").catch(() => ({}));
  const mirroredThumbnails = (saved[id] || []).filter((key) => qcPhotoId.test(key)).map((key) => qcMirror + "/qc-thumbnails/" + id + "/" + key + ".webp");
  if (status !== "none") {
    try {
      const response = await fetch(qcMirror + "/api/qc?item=" + id, { signal: AbortSignal.timeout(3500) });
      if (response.ok) {
        const mirror = await response.json();
        if (mirror.status === "ready" && Array.isArray(mirror.images)) {
          const images = [...new Set(mirror.images.map((image) => photo(image, qcMirror)).filter(Boolean))];
          if (images.length) return json({ images, status: "ready" }, 200, 120);
        }
        if (status === "unavailable" && ["pending", "none"].includes(mirror.status)) status = mirror.status;
      }
    } catch {
    }
  }
  if (status !== "none" && mirroredThumbnails.length) return json({ images: mirroredThumbnails, status: "ready" }, 200, 120);
  return json({ images: [], status });
}
async function rates(url, env) {
  try {
    const data = await upstream("https://api.frankfurter.dev/v1/latest?base=USD", 3600);
    if (data.base === "USD" && price(data.rates?.CNY)) return json(data, 200, 3600);
  } catch {
  }
  return json(await asset(env, url, "usd-rates.json"), 200, 300);
}
var imageOrigins = /* @__PURE__ */ new Set(["si.geilicdn.com", "img.alicdn.com", "cbu01.alicdn.com", "findspreadsheet.com"]);
var imageTypes = /^image\/(?:jpeg|png|webp|avif|gif)$/i;
async function imageAsset(url) {
  const address = photo(url.searchParams.get("url"));
  if (!address) return new Response(null, { status: 404 });
  const remote = new URL(address);
  if (remote.port || !imageOrigins.has(remote.hostname) || !/\.(?:jpe?g|png|webp|avif|gif)$/i.test(remote.pathname) || remote.hostname === "findspreadsheet.com" && !remote.pathname.startsWith("/uploads/")) {
    return new Response(null, { status: 404 });
  }
  const response = await fetch(remote, {
    redirect: "manual",
    signal: AbortSignal.timeout(8500),
    cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": 86400, "300-599": 0 } }
  });
  const type = response.headers.get("Content-Type")?.split(";")[0] || "";
  const size = Number(response.headers.get("Content-Length"));
  if (!response.ok || !imageTypes.test(type) || size > 1e7) return new Response(null, { status: 404 });
  return new Response(response.body, { headers: { "Content-Type": type, "Cache-Control": "public, max-age=86400", "X-Content-Type-Options": "nosniff" } });
}
var endpoints = /* @__PURE__ */ new Map([["/api/catalog", search], ["/api/product", product], ["/api/qc", qc], ["/api/qc-media", qcMedia], ["/api/rates", rates], ["/api/photo", imageAsset]]);
var worker_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const productPath = url.pathname.match(/^\/product\/3\/(\d{6,16})\/?$/);
    if (productPath) {
      const destination = new URL("/product", url);
      destination.search = url.search;
      destination.searchParams.set("id", productPath[1]);
      return Response.redirect(destination, 308);
    }
    const handler = endpoints.get(url.pathname);
    if (!handler) return env.ASSETS.fetch(request);
    if (request.method !== "GET") return new Response(null, { status: 405, headers: { Allow: "GET" } });
    try {
      return await handler(url, env);
    } catch {
      return json({ error: "temporarily unavailable" }, 503);
    }
  }
};
export {
  worker_default as default
};
