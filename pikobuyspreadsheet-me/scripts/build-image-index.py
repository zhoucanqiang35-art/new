"""Build the Pikobuy image index from the shared catalog's q6-112 image shards."""

import argparse
import base64
import hashlib
import json
from pathlib import Path
from urllib.parse import urljoin, urlsplit

from PIL import Image, ImageOps


def encode_local(path):
    with Image.open(path) as source:
        image = ImageOps.exif_transpose(source).convert("RGBA")
    canvas = Image.new("RGBA", image.size, "white")
    canvas.alpha_composite(image)
    sample = ImageOps.pad(canvas.convert("RGB"), (64, 64), Image.Resampling.BILINEAR, color="white")
    gray = sample.convert("L").resize((8, 8), Image.Resampling.BILINEAR)
    rgb = sample.resize((4, 4), Image.Resampling.BILINEAR)
    values = gray.tobytes() + rgb.tobytes()
    packed = bytearray()
    for i in range(0, len(values), 4):
        a, b, c, d = (value >> 2 for value in values[i:i + 4])
        packed.extend([(a << 2) | (b >> 4), ((b & 15) << 4) | (c >> 2), ((c & 3) << 6) | d])
    return packed


def absolute_photo(url):
    return urljoin("https://findspreadsheet.com", url)


def write_json(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, separators=(",", ":")) + "\n")


def build(shards):
    public = Path(__file__).resolve().parent.parent / "public"
    data = public / "data"
    products = {}
    required = {}
    for row in json.loads((data / "index.json").read_bytes()):
        internal, item, _, _, cover, *_ = row
        if item.isascii() and item.isdigit() and 6 <= len(item) <= 16:
            products[internal] = item
            required[internal] = {absolute_photo(cover)} if cover else set()
    for shard in data.glob("details-*.json"):
        for internal, (_, urls) in json.loads(shard.read_bytes()).items():
            if internal in required:
                required[internal].update(absolute_photo(url) for url in urls if url)

    output = bytearray()
    covered = set()
    known_urls = set()
    listing_shards = [{} for _ in range(16)]
    paths = sorted(shards.glob("*.json"))
    if not paths:
        raise ValueError("No shared image index shards found")
    for shard in paths:
        for internals, feature, url, kind in json.loads(shard.read_bytes()):
            if kind != "product":
                continue
            decoded = base64.b64decode(feature, validate=True)
            if len(decoded) != 84:
                raise ValueError(f"Unexpected descriptor size for {url}")
            for internal in dict.fromkeys(internals):
                if internal not in products:
                    continue
                number = int(internal)
                output.extend(number.to_bytes(2, "little"))
                output.extend(decoded)
                covered.add(internal)
                required[internal].discard(url)
                known_urls.add(url)
                if urlsplit(url).hostname != "findspreadsheet.com":
                    listing_shards[number % 16].setdefault(internal, []).append(url)
    missing = sum(map(len, required.values()))
    if missing or set(products) != covered:
        raise ValueError(f"Incomplete catalog index: {missing} photos and {len(products.keys() - covered)} products missing")

    product_records = len(output) // 86
    agents = json.loads((public.parent / "app" / "purchase-agents.json").read_bytes())
    platform_logos = {public / "agent-logos" / (agent["id"] + ".webp"): agent for agent in agents}
    local_paths = [
        public / "pikobuy-logo.png", public / "pikobuy-icon.png",
        *sorted((public / "guide").glob("*.jpg")),
        *platform_logos,
    ]
    pages = {}
    for number, path in enumerate(local_paths, start=65000):
        if str(number) in products:
            raise ValueError("Catalog product overlaps the site image IDs")
        output.extend(number.to_bytes(2, "little") + encode_local(path))
        pages[number] = {
            "image": "/" + path.relative_to(public).as_posix(),
            "guide": path.parent.name == "guide",
            "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
        }

        if path in platform_logos:
            agent = platform_logos[path]
            address = urlsplit(agent["template"])
            pages[number].update(name=agent["name"], url=f"{address.scheme}://{address.netloc}/")

    for number, records in enumerate(listing_shards):
        write_json(data / f"indexed-listing-{number}.json", records)
    write_json(data / "image-search-pages-v3.json", pages)
    (data / "image-features-v3.bin").write_bytes(output)
    print(f"{len(products)} catalog rows, {len(set(products.values()))} products, "
          f"{len(known_urls)} distinct product photos, {product_records} product descriptors, {len(pages)} site images")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("shards", type=Path, help="Directory of shared product image-feature shards")
    build(parser.parse_args().shards)
