"""Holy Affirmations ad design system.

Adapted from the mog-ad-creatives library: same layout skeleton, safe zones and
copy rules, different palette and hero components. Night-to-dawn palette, warm
gold accent, serif reserved for scripture.

Canvas is 1080x1920. TikTok safe box is x 44-940, y 130-1436 -- every
load-bearing element stays inside x 80-1000, y 150-1420.
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math, os, random

W, H = 1080, 1920

# --- palette: 3am night, dawn coming ---
BG     = (11, 14, 26)
GLOW   = (44, 38, 74)      # cool haze, top
DAWN   = (74, 52, 38)      # warm haze, bottom
CARD   = (22, 26, 42)
CARD2  = (30, 35, 54)
ROW    = (34, 40, 60)
ACCENT = (233, 187, 110)   # warm gold
INK    = (255, 251, 244)   # cream
SUB    = (206, 210, 224)
MUT    = (140, 148, 170)
ROSE   = (224, 150, 142)
DARK   = (12, 15, 26)
BLUE   = (60, 120, 245)    # iMessage outgoing
GREY   = (44, 48, 62)      # iMessage incoming

FB = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
FR = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
FS = "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf"
FSI = "/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf"

BRAND = "HOLY AFFIRMATIONS"


def font(p, s):
    return ImageFont.truetype(p, int(s))


def tw(d, t, f):
    b = d.textbbox((0, 0), t, font=f)
    return b[2] - b[0]


def canvas(stars=True, seed=7):
    """Night sky with a cool haze up top and dawn warmth low."""
    im = Image.new("RGB", (W, H), BG)

    g = Image.new("L", (W, H), 0)
    ImageDraw.Draw(g).ellipse((-int(W * .4), -int(H * .34), W + int(W * .4), int(H * .30)), fill=46)
    im.paste(Image.new("RGB", (W, H), GLOW), (0, 0), g.filter(ImageFilter.GaussianBlur(int(H * .11))))

    d_ = Image.new("L", (W, H), 0)
    ImageDraw.Draw(d_).ellipse((-int(W * .45), H - int(H * .30), W + int(W * .45), H + int(H * .34)), fill=52)
    im.paste(Image.new("RGB", (W, H), DAWN), (0, 0), d_.filter(ImageFilter.GaussianBlur(int(H * .12))))

    if stars:
        rnd = random.Random(seed)
        sd = ImageDraw.Draw(im)
        for _ in range(90):
            x, y = rnd.randint(0, W), rnd.randint(0, int(H * .62))
            r = rnd.choice((1, 1, 1, 2))
            v = rnd.randint(70, 150)
            sd.ellipse((x - r, y - r, x + r, y + r), fill=(v, v, int(v * 1.06)))
    return im


def kicker(im, text, y=280):
    """Centered gold outline chip."""
    d = ImageDraw.Draw(im)
    kf = font(FB, 34)
    w = tw(d, text, kf)
    x = (W - (w + 64)) // 2
    d.rounded_rectangle((x, y, x + w + 64, y + 70), radius=35, outline=ACCENT, width=3)
    d.text((x + 32, y + 16), text, font=kf, fill=ACCENT)
    return y + 70


def head(im, lines, y, size=112, color=INK, ul=None, maxw=900, lead=1.16):
    """Centered auto-fit headline. `ul` underlines that line index in gold."""
    d = ImageDraw.Draw(im)
    while size > 46:
        hf = font(FB, size)
        if max(tw(d, l, hf) for l in lines) <= maxw:
            break
        size -= 4
    hf = font(FB, size)
    for i, l in enumerate(lines):
        x = (W - tw(d, l, hf)) // 2
        d.text((x, y), l, font=hf, fill=color)
        if ul == i:
            d.rounded_rectangle((x, y + int(size * 1.02), x + tw(d, l, hf), y + int(size * 1.02) + 12),
                                radius=6, fill=ACCENT)
        y += int(size * lead)
    return y


def sub(im, lines, y, size=42, color=SUB, maxw=860):
    d = ImageDraw.Draw(im)
    sf = font(FR, size)
    while max(tw(d, l, sf) for l in lines) > maxw and size > 28:
        size -= 2
        sf = font(FR, size)
    for l in lines:
        d.text(((W - tw(d, l, sf)) // 2, y), l, font=sf, fill=color)
        y += int(size * 1.42)
    return y


def verse(im, lines, ref, y=560, size=62):
    """Scripture card: gold left rule, serif italic body, reference in gold."""
    d = ImageDraw.Draw(im)
    vf = font(FSI, size)
    while max(tw(d, l, vf) for l in lines) > 640 and size > 36:
        size -= 3
        vf = font(FSI, size)
    body_h = int(size * 1.36) * len(lines)
    h = body_h + 190
    d.rounded_rectangle((100, y, 940, y + h), radius=44, fill=CARD, outline=(56, 62, 88), width=3)
    d.rounded_rectangle((100, y + 46, 110, y + h - 46), radius=5, fill=ACCENT)

    yy = y + 72
    for l in lines:
        d.text((166, yy), l, font=vf, fill=INK)
        yy += int(size * 1.36)
    d.text((166, yy + 34), ref, font=font(FB, 36), fill=ACCENT)
    return y + h


def bubble(im, text_lines, y, side="in", size=44, tail=True):
    """iMessage-style bubble. side='in' grey left, 'out' blue right."""
    d = ImageDraw.Draw(im)
    bf = font(FR, size)
    tw_ = max(tw(d, l, bf) for l in text_lines)
    bw = tw_ + 76
    bh = int(size * 1.42) * len(text_lines) + 50
    if side == "in":
        x0 = 90
        fill, fg = GREY, INK
    else:
        x0 = W - 90 - bw
        fill, fg = BLUE, (255, 255, 255)
    d.rounded_rectangle((x0, y, x0 + bw, y + bh), radius=38, fill=fill)
    if tail:
        if side == "in":
            d.ellipse((x0 - 4, y + bh - 34, x0 + 26, y + bh - 4), fill=fill)
        else:
            d.ellipse((x0 + bw - 26, y + bh - 34, x0 + bw + 4, y + bh - 4), fill=fill)
    yy = y + 25
    for l in text_lines:
        d.text((x0 + 38, yy), l, font=bf, fill=fg)
        yy += int(size * 1.42)
    return y + bh + 26


def thread_header(im, name, time_label, y=190):
    """Contact name + timestamp above a message thread."""
    d = ImageDraw.Draw(im)
    nf = font(FB, 44)
    d.ellipse((W // 2 - 46, y, W // 2 + 46, y + 92), fill=CARD2)
    initial = name.strip()[0].upper()
    inf = font(FB, 46)
    d.text((W // 2 - tw(d, initial, inf) // 2, y + 20), initial, font=inf, fill=ACCENT)
    d.text(((W - tw(d, name, nf)) // 2, y + 108), name, font=nf, fill=INK)
    tf = font(FR, 32)
    d.text(((W - tw(d, time_label, tf)) // 2, y + 166), time_label, font=tf, fill=MUT)
    return y + 210


def lockscreen(im, time_text, date_text, notif_title, notif_lines, y=330):
    """Drawn phone lock screen: big clock + one notification card."""
    d = ImageDraw.Draw(im)
    df = font(FR, 40)
    d.text(((W - tw(d, date_text, df)) // 2, y), date_text, font=df, fill=SUB)
    cf = font(FB, 250)
    d.text(((W - tw(d, time_text, cf)) // 2, y + 62), time_text, font=cf, fill=INK)

    ny = y + 400
    nh = 106 + int(46 * 1.34) * len(notif_lines)
    d.rounded_rectangle((100, ny, 940, ny + nh), radius=42, fill=(38, 43, 62), outline=(60, 66, 92), width=2)
    d.rounded_rectangle((138, ny + 30, 198, ny + 90), radius=18, fill=ACCENT)
    d.text((144, ny + 46), "HA", font=font(FB, 32), fill=DARK)
    d.text((222, ny + 34), notif_title, font=font(FB, 34), fill=INK)
    nowf = font(FR, 30)
    d.text((940 - 38 - tw(d, "now", nowf), ny + 36), "now", font=nowf, fill=MUT)
    yy = ny + 88
    nf = font(FR, 46)
    for l in notif_lines:
        d.text((222, yy), l, font=nf, fill=SUB)
        yy += int(46 * 1.34)
    return ny + nh


def proof_rows(im, rows, y):
    """Proof rows live in the lower half, so they stay inside x 100-940 -- clear
    of TikTok's right-hand engagement rail."""
    d = ImageDraw.Draw(im)
    rf = font(FB, 36)
    while max(tw(d, r, rf) for r in rows) > 620 and rf.size > 26:
        rf = font(FB, rf.size - 2)
    for r in rows:
        d.rounded_rectangle((100, y, 940, y + 118), radius=38, fill=CARD, outline=(52, 58, 82), width=2)
        cx, cy = 156, y + 59
        d.ellipse((cx - 28, cy - 28, cx + 28, cy + 28), fill=ACCENT)
        d.line((cx - 14, cy + 1, cx - 4, cy + 12), fill=DARK, width=8)
        d.line((cx - 4, cy + 12, cx + 15, cy - 13), fill=DARK, width=8)
        d.text((216, y + 37), r, font=rf, fill=INK)
        y += 146
    return y


def cta(im, label, y):
    d = ImageDraw.Draw(im)
    bf = font(FB, 52)
    w = tw(d, label, bf)
    x0 = (W - (w + 140)) // 2
    d.rounded_rectangle((x0, y, x0 + w + 140, y + 114), radius=57, fill=ACCENT)
    d.text((x0 + 70, y + 27), label, font=bf, fill=DARK)
    return y + 114


def brand(im, y=1352, tag="SCRIPTURE FOR THE 3 AM HOURS"):
    d = ImageDraw.Draw(im)
    t = f"{BRAND}  ·  {tag}"
    bf = font(FB, 32)
    while tw(d, t, bf) > 840 and bf.size > 22:      # clear of the engagement rail
        bf = font(FB, bf.size - 2)
    d.text(((W - tw(d, t, bf)) // 2, y), t, font=bf, fill=MUT)
