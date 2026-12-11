#!/usr/bin/env python3
# SUPERSEDED (Dec 2026): the portfolio is now designed as a slide deck in Claude and exported to PDF.
# Running this script would overwrite public/downloads/leroy-brothers-toile-blanche-portfolio.pdf with the old text-only version.
"""
Builds public/downloads/leroy-brothers-toile-blanche-portfolio.pdf from the
Toile Blanche entry in src/data/projects.ts, so the PDF always matches the site.

Run after editing the Toile Blanche texts:
    python3 scripts/build-portfolio.py
Requires: pip install reportlab pillow
"""
import re
from datetime import date
from pathlib import Path

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Image,
                                PageBreak, KeepTogether)
from xml.sax.saxutils import escape
import io
from PIL import Image as PILImage

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src/data/projects.ts"
OUT = ROOT / "public/downloads/leroy-brothers-toile-blanche-portfolio.pdf"
IMG = ROOT / "public/images/projects/toile-blanche"

# Fonts with full Latin coverage (é, ×, ²). Falls back to Helvetica if missing.
FONT, BOLD = "Helvetica", "Helvetica-Bold"
for regular, bold in [
    ("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"),
    ("/Library/Fonts/Arial Unicode.ttf", "/Library/Fonts/Arial Unicode.ttf"),
]:
    if Path(regular).exists() and Path(bold).exists():
        pdfmetrics.registerFont(TTFont("Body", regular))
        pdfmetrics.registerFont(TTFont("BodyBold", bold))
        FONT, BOLD = "Body", "BodyBold"
        break


def small_image(path: Path, width: float, height: float, **kw) -> Image:
    """Embed a downscaled JPEG so the PDF stays small enough to email."""
    im = PILImage.open(path).convert("RGB")
    im.thumbnail((1400, 1400))
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=78, optimize=True)
    buf.seek(0)
    return Image(buf, width=width, height=height, **kw)


def field(entry: str, name: str) -> str:
    m = re.search(name + r":\s*`(.*?)`", entry, re.S)
    if not m:
        raise SystemExit(f"Field {name} not found in projects.ts")
    return m.group(1)


src = SRC.read_text(encoding="utf-8")
start = src.index('id: "toile-blanche"')
end = src.index('id: "uncanny-council"')
entry = src[start:end]
page = field(entry, "projectPageContent")
statement = field(entry, "exploreContent")

styles = {
    "label": ParagraphStyle("label", fontName=FONT, fontSize=7.5, leading=10, textColor="#777777", spaceAfter=4),
    "title": ParagraphStyle("title", fontName=BOLD, fontSize=30, leading=32, spaceAfter=10),
    "h1": ParagraphStyle("h1", fontName=BOLD, fontSize=16, leading=20, spaceBefore=6, spaceAfter=10),
    "h2": ParagraphStyle("h2", fontName=BOLD, fontSize=9, leading=12, spaceBefore=16, spaceAfter=4, textColor="#000000"),
    "work": ParagraphStyle("work", fontName=BOLD, fontSize=10, leading=13, spaceBefore=8),
    "body": ParagraphStyle("body", fontName=FONT, fontSize=9.5, leading=14, spaceAfter=6, alignment=TA_LEFT),
    "small": ParagraphStyle("small", fontName=FONT, fontSize=8.5, leading=12, textColor="#444444"),
}

HEADING = re.compile(r"^(LOG \d{2} - .+|LEGAL INSTRUMENTS|THE SYSTEM - SIX LOGS)$")

story = []
W = A4[0] - 40 * mm

# Cover
story.append(Paragraph("LEROY BROTHERS", styles["label"]))
story.append(Spacer(1, 30 * mm))
story.append(Paragraph("Toile Blanche", styles["title"]))
story.append(Paragraph("An Institution as Readymade", styles["h1"]))
story.append(Paragraph("Institutional readymade, durational. Saint-Paul-de-Vence, France. Designated 30 April 2026, ongoing.", styles["body"]))
story.append(Spacer(1, 10 * mm))
plaque = IMG / "plaque-2026-04-30.png"
if plaque.exists():
    story.append(small_image(plaque, W, W * 678 / 1024))
story.append(Spacer(1, 8 * mm))
story.append(Paragraph(f"Portfolio, {date.today():%B %Y}. www.leroybrothers.com. hello@leroybrothers.com", styles["small"]))
story.append(PageBreak())

# Statement
story.append(Paragraph("STATEMENT", styles["label"]))
for para in [p.strip() for p in statement.split("\n\n") if p.strip()]:
    style = styles["h1"] if para == para.split("\n")[0] and len(para) < 70 and para.endswith("Statement") else styles["body"]
    story.append(Paragraph(escape(para).replace("\n", "<br/>"), style))
story.append(PageBreak())

# The work: logs and instruments
story.append(Paragraph("THE WORK", styles["label"]))
blocks = [b.strip() for b in page.split("\n\n") if b.strip()]
for block in blocks:
    lines = block.split("\n")
    if HEADING.match(lines[0].strip()):
        story.append(Paragraph(escape(lines[0].strip()), styles["h2"]))
        for line in lines[1:]:
            story.append(Paragraph(escape(line), styles["body"]))
        continue
    if len(lines) >= 2 and len(lines[0]) < 70 and not lines[0].endswith("."):
        # A work: title, then materials, description and status
        parts = [Paragraph(escape(lines[0]), styles["work"])]
        parts += [Paragraph(escape(l), styles["small"] if i == 0 else styles["body"]) for i, l in enumerate(lines[1:])]
        story.append(KeepTogether(parts))
    else:
        story.append(Paragraph(escape(block).replace("\n", "<br/>"), styles["body"]))

# Images
extra = [IMG / f"hotel{i}.png" for i in (1, 3, 5)]
extra = [p for p in extra if p.exists()]
if extra:
    story.append(PageBreak())
    story.append(Paragraph("SITE", styles["label"]))
    for p in extra:
        story.append(small_image(p, W, W * 0.62, kind="proportional"))
        story.append(Spacer(1, 6 * mm))

# About and contact
story.append(PageBreak())
story.append(Paragraph("LEROY BROTHERS", styles["label"]))
story.append(Paragraph(
    "Belgian art collective founded in 1997 by three brothers: Gregory, Gilles and Nicolas. Individual authorship was dissolved at founding. "
    "From 2003 the practice moved to systems-based work on networks, platforms, algorithms and institutional structures: fictional artists, "
    "social media platforms, outsourced production, autonomous AI conversation. In 2026 it reached the institution itself.",
    styles["body"]))
story.append(Spacer(1, 6 * mm))
story.append(Paragraph("Contact: hello@leroybrothers.com", styles["body"]))
story.append(Paragraph("Archive: www.leroybrothers.com", styles["body"]))
story.append(Paragraph("Represented by Toile Blanche Contemporary, Saint-Paul-de-Vence: www.toileblanchecontemporary.com", styles["body"]))


def footer(canvas, doc):
    canvas.saveState()
    canvas.setFont(FONT, 7)
    canvas.setFillColor("#888888")
    canvas.drawString(20 * mm, 12 * mm, "Leroy Brothers  /  Toile Blanche  /  www.leroybrothers.com")
    canvas.drawRightString(A4[0] - 20 * mm, 12 * mm, str(doc.page))
    canvas.restoreState()


OUT.parent.mkdir(parents=True, exist_ok=True)
doc = SimpleDocTemplate(str(OUT), pagesize=A4, leftMargin=20 * mm, rightMargin=20 * mm,
                        topMargin=20 * mm, bottomMargin=22 * mm,
                        title="Leroy Brothers: Toile Blanche, Portfolio", author="Leroy Brothers")
doc.build(story, onFirstPage=footer, onLaterPages=footer)
print(f"Wrote {OUT.relative_to(ROOT)}")
