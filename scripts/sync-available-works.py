#!/usr/bin/env python3
"""
Syncs the "Available Works" page with the Leroy Brothers inventory on
Toile Blanche Contemporary (the gallery site is the source of truth).

    python3 scripts/sync-available-works.py

What it does:
- reads every work on https://www.toileblanchecontemporary.com/artists/29-leroy-brothers/works/
- downloads each main image (resized) into public/images/available/
- writes src/data/availableWorks.json (title, year, medium, dimensions, sold, link)
Run it whenever works are added, sold or edited on TBC, then commit the changes.
Requires: pip install pillow ; curl on the PATH.
"""
import html
import io
import json
import re
import subprocess
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://www.toileblanchecontemporary.com"
LIST = f"{BASE}/artists/29-leroy-brothers/works/"
IMG_DIR = ROOT / "public/images/available"
OUT = ROOT / "src/data/availableWorks.json"
CDN = "https://static-assets.artlogic.net/"


def get(url: str) -> bytes:
    return subprocess.run(["curl", "-sL", "--max-time", "60", url], capture_output=True, check=True).stdout


def text(s: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s))).strip()


def parse_work(path: str) -> dict:
    page = get(BASE + path).decode("utf-8", "replace")
    title = text(re.search(r'class="[^"]*\btitle\b[^"]*"[^>]*>(.*?)</', page, re.S).group(1))
    title = re.sub(r"\s+:", ":", title)
    flat = re.sub(r"\s+", " ", html.unescape(re.sub("<[^>]+>", "|", page)))
    seg = flat[flat.find("|" + title.split(":")[0]):][:800]
    parts = [p.strip() for p in seg.split("|") if p.strip() and p.strip() != ","]
    year = next((p for p in parts if re.fullmatch(r"\d{4}", p)), "")
    after = parts[parts.index(year) + 1:] if year in parts else []
    medium = after[0] if after and not re.search(r"\d+\s*x\s*\d+", after[0]) else ""
    dims = next((p for p in after[:4] if re.search(r"\d+(\.\d+)?\s*x\s*\d+", p)), "")
    # Artlogic keeps a "Sold" label in the template and hides it unless the work is sold.
    sold = bool(re.search(r'class="[^"]*sold_out_dynamic(?![^"]*hidden)[^"]*"', page))
    pm = re.search(r'class="price">\s*(?:&euro;|€)\s*([\d.,]+)', page)
    price = int(float(pm.group(1).replace(",", ""))) if pm else None
    img = None
    for m in re.finditer(re.escape(CDN) + r"w_\d+,h_\d+,c_limit[^/]*/(ws-artlogicwebsite\d+/usr/images/artworks/[^\"' )]+)", page):
        img = m.group(1)
        break
    return dict(title=title, year=int(year) if year else None, medium=medium,
                dimensions=dims.replace("x", " × ").replace("cm", " cm").replace("  ", " ").strip(),
                price_eur=None if sold else price, sold=sold, url=BASE + path, src=img)


def main() -> None:
    listing = get(LIST).decode("utf-8", "replace")
    paths = []
    for p in re.findall(r'href="(/artists/29-leroy-brothers/works/\d+[^"/]*/)"', listing):
        if p not in paths:
            paths.append(p)
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    works = []
    for p in paths:
        w = parse_work(p)
        slug = re.sub(r"[^a-z0-9]+", "-", w["title"].lower()).strip("-")
        src = w.pop("src")
        if src:
            raw = get(CDN + "w_1600,h_1600,c_limit,f_jpg,q_85/" + src)
            im = Image.open(io.BytesIO(raw)).convert("RGB")
            im.thumbnail((1200, 1200))
            im.save(IMG_DIR / f"{slug}.jpg", "JPEG", quality=82, optimize=True, progressive=True)
            w["image"] = f"/images/available/{slug}.jpg"
        else:
            w["image"] = None
        works.append(w)
        print(f"{'SOLD ' if w['sold'] else '     '}{w['year']}  {w['title']}  {w['price_eur'] or 'on request'}")
    OUT.write_text(json.dumps(works, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"{len(works)} works written to {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
