#!/usr/bin/env python3
"""
Génère les épingles Pinterest verticales (1000x1500 JPEG) pour chaque guide de teletravail-confort.com
ainsi que le flux RSS officiel /public/pinterest-feed.xml (compatible Connexion automatique Pinterest).
"""

from __future__ import annotations

import json
import os
import re
from datetime import datetime, timezone
from email.utils import format_datetime
from pathlib import Path
from xml.sax.saxutils import escape

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "src" / "data"
PUBLIC_DIR = ROOT / "public"
OUT_IMG_DIR = PUBLIC_DIR / "pinterest"
OUT_RSS_PATH = PUBLIC_DIR / "pinterest-feed.xml"

DOMAIN = "https://teletravail-confort.com"
PIN_W, PIN_H = 1000, 1500
CURRENT_YEAR = str(datetime.now().year)

# Palette Moderne / Ergonomie Télétravail Confort
BG_SLATE = (248, 250, 252)       # #f8fafc
CARD_SOFT = (239, 246, 255)      # #eff6ff
INK_NAVY = (15, 23, 42)          # #0f172a
INK_MUTED = (71, 85, 105)        # #475569
ACCENT_DEFAULT = (29, 78, 216)   # #1d4ed8
BORDER_SLATE = (226, 232, 240)   # #e2e8f0

CATEGORY_ACCENTS = {
    "bureaux-assis-debout": (29, 78, 216),
    "fauteuils-ergonomiques": (15, 118, 110),
    "supports-bras-ecrans": (67, 56, 202),
    "eclairage-bureau": (180, 83, 9),
    "souris-claviers-ergonomiques": (3, 105, 161),
    "accessoires-bureau": (51, 65, 85),
}


def resolve_year(text: str) -> str:
    return (text or "").replace("{year}", CURRENT_YEAR).strip()


def load_font(size: int, bold: bool = False, serif: bool = False) -> ImageFont.FreeTypeFont:
    candidates = []
    if serif:
        candidates = [
            "/System/Library/Fonts/Supplemental/Georgia Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Georgia.ttf",
        ]
    elif bold:
        candidates = [
            "/System/Library/Fonts/Supplemental/Avenir Next.ttc",
            "/System/Library/Fonts/HelveticaNeue.ttc",
            "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        ]
    else:
        candidates = [
            "/System/Library/Fonts/Supplemental/Avenir Next.ttc",
            "/System/Library/Fonts/HelveticaNeue.ttc",
            "/System/Library/Fonts/Supplemental/Arial.ttf",
        ]

    for path in candidates:
        if os.path.exists(path):
            try:
                if path.endswith(".ttc"):
                    idx = 1 if bold else 0
                    return ImageFont.truetype(path, size=size, index=idx)
                return ImageFont.truetype(path, size=size)
            except Exception:
                try:
                    return ImageFont.truetype(path, size=size)
                except Exception:
                    continue
    return ImageFont.load_default()


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_width: int, max_lines: int = 4):
    words = text.split()
    lines = []
    current = ""
    for word in words:
        test = f"{current} {word}".strip()
        bbox = draw.textbbox((0, 0), test, font=font)
        if bbox[2] - bbox[0] <= max_width:
            current = test
        else:
            if current:
                lines.append(current)
            current = word
            if len(lines) >= max_lines:
                break
    if current and len(lines) < max_lines:
        lines.append(current)
    joined = " ".join(lines)
    if len(joined) < len(text) and lines:
        last = lines[-1]
        while len(last) > 3 and draw.textbbox((0, 0), last + "...", font=font)[2] > max_width:
            last = last[:-1].rstrip()
        lines[-1] = last.rstrip(" ,;:-") + "..."
    return lines


def find_local_hero(guide, categories_by_slug) -> Path | None:
    feat = guide.get("featuredImageUrl") or ""
    if feat.startswith("/"):
        p = PUBLIC_DIR / feat.lstrip("/")
        if p.exists():
            return p
    cat = categories_by_slug.get(guide.get("categorySlug", ""))
    if cat and cat.get("heroImage") and str(cat["heroImage"]).startswith("/"):
        p = PUBLIC_DIR / cat["heroImage"].lstrip("/")
        if p.exists():
            return p
    for fallback_name in ("hero-bg.webp", "og-default.jpg"):
        p = PUBLIC_DIR / fallback_name
        if p.exists():
            return p
    return None


def find_star_product_image(guide, products_by_slug) -> Path | None:
    slugs = []
    if guide.get("starProductSlug"):
        slugs.append(guide["starProductSlug"])
    slugs.extend(guide.get("featuredProductSlugs") or [])
    for slug in slugs:
        prod = products_by_slug.get(slug)
        if not prod:
            continue
        img_url = prod.get("imageUrl") or prod.get("image") or ""
        if img_url.startswith("/"):
            p = PUBLIC_DIR / img_url.lstrip("/")
            if p.exists():
                return p
    return None


def make_pin_image(guide, categories_by_slug, products_by_slug, out_path: Path):
    cat_slug = guide.get("categorySlug", "")
    cat = categories_by_slug.get(cat_slug, {})
    cat_label = (cat.get("shortName") or cat.get("name") or "Télétravail").upper()
    accent = CATEGORY_ACCENTS.get(cat_slug, ACCENT_DEFAULT)

    canvas = Image.new("RGB", (PIN_W, PIN_H), BG_SLATE)
    draw = ImageDraw.Draw(canvas)

    # 1. Top hero photo (0..780)
    hero_h = 780
    bg_path = find_local_hero(guide, categories_by_slug)
    if bg_path:
        with Image.open(bg_path) as im:
            im = im.convert("RGB")
            fitted = ImageOps.fit(im, (PIN_W, hero_h), method=Image.Resampling.LANCZOS)
            canvas.paste(fitted, (0, 0))
    else:
        draw.rectangle([(0, 0), (PIN_W, hero_h)], fill=CARD_SOFT)

    # Soft navy top vignette + smooth slate bottom blend
    overlay = Image.new("RGBA", (PIN_W, hero_h), (0, 0, 0, 0))
    ov_draw = ImageDraw.Draw(overlay)
    for y in range(170):
        alpha = int(100 * (1 - y / 170))
        ov_draw.line([(0, y), (PIN_W, y)], fill=(15, 23, 42, alpha))
    for y in range(hero_h - 240, hero_h):
        ratio = (y - (hero_h - 240)) / 240
        alpha = int(255 * (ratio ** 1.6))
        ov_draw.line([(0, y), (PIN_W, y)], fill=(*BG_SLATE, alpha))
    canvas.paste(overlay, (0, 0), overlay)

    # Top brand pill
    font_brand = load_font(24, bold=True)
    brand_text = "TÉLÉTRAVAIL CONFORT  •  GUIDE ERGONOMIE"
    bb = draw.textbbox((0, 0), brand_text, font=font_brand)
    bw = (bb[2] - bb[0]) + 44
    bh = 52
    bx = (PIN_W - bw) // 2
    by = 44
    draw.rounded_rectangle([(bx, by), (bx + bw, by + bh)], radius=26, fill=BG_SLATE)
    draw.text((bx + 22, by + 11), brand_text, font=font_brand, fill=INK_NAVY)

    # Star product inset card (prominent because hero-bg is shared across guides)
    prod_img_path = find_star_product_image(guide, products_by_slug)
    if prod_img_path:
        try:
            with Image.open(prod_img_path) as pim:
                pim = pim.convert("RGBA")
                card_size = 340
                inset_bg = Image.new("RGBA", (card_size, card_size), (255, 255, 255, 255))
                pim.thumbnail((card_size - 32, card_size - 32), Image.Resampling.LANCZOS)
                px = (card_size - pim.width) // 2
                py = (card_size - pim.height) // 2
                inset_bg.paste(pim, (px, py), pim)

                mask = Image.new("L", (card_size, card_size), 0)
                ImageDraw.Draw(mask).rounded_rectangle([(0, 0), (card_size, card_size)], radius=32, fill=255)

                shadow = Image.new("RGBA", (card_size + 28, card_size + 28), (0, 0, 0, 0))
                ImageDraw.Draw(shadow).rounded_rectangle(
                    [(14, 14), (card_size + 14, card_size + 14)], radius=32, fill=(15, 23, 42, 75)
                )
                shadow = shadow.filter(ImageFilter.GaussianBlur(12))

                pos_x = (PIN_W - card_size) // 2
                pos_y = 220
                canvas.paste(shadow, (pos_x - 14, pos_y - 6), shadow)
                canvas.paste(inset_bg.convert("RGB"), (pos_x, pos_y), mask)
                draw.rounded_rectangle(
                    [(pos_x, pos_y), (pos_x + card_size, pos_y + card_size)],
                    radius=32,
                    outline=BORDER_SLATE,
                    width=3,
                )
        except Exception:
            pass

    # 2. Editorial bottom card
    pad_x = 68
    card_top = 735
    card_bottom = 1445
    draw.rounded_rectangle(
        [(44, card_top), (PIN_W - 44, card_bottom)],
        radius=36,
        fill=(255, 255, 255),
        outline=BORDER_SLATE,
        width=3,
    )

    # Category pill
    font_cat = load_font(25, bold=True)
    cat_bbox = draw.textbbox((0, 0), cat_label, font=font_cat)
    cw = (cat_bbox[2] - cat_bbox[0]) + 40
    ch = 50
    cy = card_top + 46
    draw.rounded_rectangle([(pad_x, cy), (pad_x + cw, cy + ch)], radius=25, fill=accent)
    draw.text((pad_x + 20, cy + 10), cat_label, font=font_cat, fill=(255, 255, 255))

    # Main title
    raw_title = resolve_year(guide.get("seoTitle") or guide.get("title") or "")
    font_title = load_font(54, bold=True, serif=True)
    max_text_w = PIN_W - (pad_x * 2)
    title_lines = wrap_text(draw, raw_title, font_title, max_text_w, max_lines=4)
    if len(title_lines) >= 4:
        font_title = load_font(48, bold=True, serif=True)
        title_lines = wrap_text(draw, raw_title, font_title, max_text_w, max_lines=4)

    ty = cy + ch + 34
    line_step = 66 if font_title.size >= 52 else 60
    for line in title_lines:
        draw.text((pad_x, ty), line, font=font_title, fill=INK_NAVY)
        ty += line_step

    # Subtitle
    excerpt = re.sub(r"\s+", " ", resolve_year(guide.get("seoDescription") or guide.get("excerpt") or ""))
    font_sub = load_font(27, bold=False)
    sub_lines = wrap_text(draw, excerpt, font_sub, max_text_w, max_lines=3)
    sy = ty + 20
    for line in sub_lines:
        if sy < card_bottom - 140:
            draw.text((pad_x, sy), line, font=font_sub, fill=INK_MUTED)
            sy += 38

    # CTA button
    cta_h = 74
    cta_y = card_bottom - cta_h - 40
    draw.rounded_rectangle(
        [(pad_x, cta_y), (PIN_W - pad_x, cta_y + cta_h)],
        radius=20,
        fill=accent,
    )
    font_cta = load_font(28, bold=True)
    cta_text = "Lire le guide sur teletravail-confort.com"
    cb = draw.textbbox((0, 0), cta_text, font=font_cta)
    cx = (PIN_W - (cb[2] - cb[0])) // 2
    draw.text((cx, cta_y + 20), cta_text, font=font_cta, fill=(255, 255, 255))

    canvas.save(out_path, format="JPEG", quality=88, optimize=True)


def parse_pub_date(date_str: str) -> str:
    try:
        dt = datetime.strptime(date_str[:10], "%Y-%m-%d").replace(hour=9, minute=0, tzinfo=timezone.utc)
    except Exception:
        dt = datetime.now(timezone.utc)
    return format_datetime(dt)


def main():
    OUT_IMG_DIR.mkdir(parents=True, exist_ok=True)

    guides = json.loads((DATA_DIR / "guides.json").read_text(encoding="utf-8"))
    categories = json.loads((DATA_DIR / "categories.json").read_text(encoding="utf-8"))
    products = json.loads((DATA_DIR / "products.json").read_text(encoding="utf-8"))

    categories_by_slug = {c["slug"]: c for c in categories}
    products_by_slug = {p["slug"]: p for p in products}

    rss_items = []
    for guide in guides:
        slug = guide["slug"]
        out_img = OUT_IMG_DIR / f"{slug}.jpg"
        make_pin_image(guide, categories_by_slug, products_by_slug, out_img)
        file_size = out_img.stat().st_size

        title = resolve_year(guide.get("seoTitle") or guide.get("title") or "")
        desc = resolve_year(guide.get("seoDescription") or guide.get("excerpt") or "")
        cat_name = categories_by_slug.get(guide.get("categorySlug", ""), {}).get("name", "Télétravail")
        pin_desc = f"{desc} | Guide & comparatif {cat_name} sur Télétravail Confort."
        link = f"{DOMAIN}/guides/{slug}"
        img_url = f"{DOMAIN}/pinterest/{slug}.jpg"
        pub_date = parse_pub_date(guide.get("updatedAt") or guide.get("publishedAt") or "2026-12-15")

        rss_items.append(
            f"""    <item>
      <title>{escape(title)}</title>
      <link>{escape(link)}</link>
      <guid isPermaLink="true">{escape(link)}</guid>
      <pubDate>{escape(pub_date)}</pubDate>
      <description>{escape(pin_desc)}</description>
      <category>{escape(cat_name)}</category>
      <enclosure url="{escape(img_url)}" length="{file_size}" type="image/jpeg" />
      <media:content url="{escape(img_url)}" medium="image" type="image/jpeg" width="{PIN_W}" height="{PIN_H}" />
    </item>"""
        )

    now_rfc = format_datetime(datetime.now(timezone.utc))
    rss_xml = f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Télétravail Confort — Guides &amp; Comparatifs Ergonomie Bureau</title>
    <link>{DOMAIN}/guides</link>
    <atom:link href="{DOMAIN}/pinterest-feed.xml" rel="self" type="application/rss+xml" />
    <description>Guides pratiques, comparatifs et sélections de matériel ergonomique pour le télétravail : bureaux assis-debout, fauteuils, bras d'écran, éclairage et accessoires.</description>
    <language>fr-fr</language>
    <lastBuildDate>{escape(now_rfc)}</lastBuildDate>
{chr(10).join(rss_items)}
  </channel>
</rss>
"""
    OUT_RSS_PATH.write_text(rss_xml, encoding="utf-8")
    print(f"Generated {len(guides)} Pinterest pins in {OUT_IMG_DIR} and RSS feed at {OUT_RSS_PATH}")


if __name__ == "__main__":
    main()
