"""
Icon Gen only: the file somebody gets for an icon that isn't approved yet.
PNG, 500 by 500, with DRAFT across the middle so it can't pass for a finished
icon. The mark is made here, so the browser never handles a clean file.
"""
import io
import os

import paths

PX = 500
ANGLE = 30
FONT = os.path.join(paths.WEB_DIR, "icongen", "ds", "fonts", "EuclidCircularB-Bold.otf")


def draft_file(raw):
    from PIL import Image, ImageDraw, ImageFont
    with Image.open(io.BytesIO(raw)) as source:
        icon = source.convert("RGBA")
    icon.thumbnail((PX, PX), Image.LANCZOS)
    page = Image.new("RGBA", (PX, PX), (0, 0, 0, 0))
    page.paste(icon, ((PX - icon.width) // 2, (PX - icon.height) // 2))
    try:
        font = ImageFont.truetype(FONT, 104)
    except OSError:
        font = ImageFont.load_default(104)
    # A light word with a dark edge shows on white, on dark and on the icon itself.
    mark = Image.new("RGBA", (PX, PX), (0, 0, 0, 0))
    ImageDraw.Draw(mark).text((PX / 2, PX / 2), "DRAFT", font=font, anchor="mm", fill=(255, 255, 255, 190),
                              stroke_width=3, stroke_fill=(15, 15, 16, 190))
    page.alpha_composite(mark.rotate(ANGLE, Image.BICUBIC))
    out = io.BytesIO()
    page.save(out, "PNG", optimize=True)
    return out.getvalue()
