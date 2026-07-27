"""Holy Affirmations slideshow batch - 2026-07-27.

Four narrative card sets, each rendered three ways:
  cards/    1080x1920 PNG   - master stills, drop straight into CapCut/TikTok slideshow
  carousel/  720x1280       - TikTok native Carousel, <=500KB each
  video/    1080x1920 MP4   - assembled slideshow, hard cuts + zoom drift + audio bed

Angles are picked from what the account already proved:
  set 1  3 AM anxiety   -> ha-anxiety-slideshow, $4.00 CPI, 84% of spend, no fatigue
  set 2  iMessage       -> ha-anxiety-imessage / ha-imsg-mom-3am / ha-imsg-group-sunday
  set 3  lock screen    -> ha-anxiety-lockscreen, $1.69 CPI (small sample, best in account)
  set 4  Sunday->Monday -> new angle, same 3 AM voice

Scripture is KJV (public domain).
"""
import os, shutil, subprocess, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib_ha import *          # noqa: F403
import imageio_ffmpeg

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
FPS = 30
ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CARDS, CAR, VID = (os.path.join(ROOT, d) for d in ("cards", "carousel", "video"))
for p in (CARDS, CAR, VID):
    os.makedirs(p, exist_ok=True)

PROOF = [
    "Scripture-based, not generic quotes",
    "A set for 3 AM. A set for 6 AM.",
    "3-day free trial. Cancel in Settings.",
]


# ---------------------------------------------------------------- set 1: 3 AM
def s1():
    tag = "SCRIPTURE FOR THE 3 AM HOURS"
    cards = []

    im = canvas(seed=3)
    kicker(im, "THE HOUR NOBODY POSTS ABOUT", 300)
    head(im, ["3:47 AM.", "AWAKE", "AGAIN."], 520, 132)
    brand(im, tag=tag)
    cards.append(im)

    im = canvas(seed=11)
    head(im, ["YOU MEANT", "TO PRAY."], 480, 124)
    head(im, ["YOU OPENED", "YOUR PHONE."], 830, 124, ul=1)
    brand(im, tag=tag)
    cards.append(im)

    im = canvas(seed=19)
    kicker(im, "SO PUT SOMETHING ELSE ON THE SCREEN", 300)
    verse(im, ["Casting all your care", "upon him; for he", "careth for you."], "1 PETER 5:7", y=520)
    brand(im, tag=tag)
    cards.append(im)

    im = canvas(seed=23)
    head(im, ["ONE VERSE.", "OUT LOUD.", "TWICE."], 520, 132, ul=2)
    sub(im, ["It is a small thing.", "It is also the only thing that works at 3 AM."], 1030)
    brand(im, tag=tag)
    cards.append(im)

    im = canvas(seed=29)
    kicker(im, "HOLY AFFIRMATIONS", 250)
    head(im, ["BUILT FOR THE", "HOURS YOU'RE", "AWAKE."], 400, 104, ul=2)
    proof_rows(im, PROOF, 790)
    cta(im, "Open the 3 AM set", 1250)
    brand(im, y=1400, tag=tag)
    cards.append(im)
    return cards, tag


# ------------------------------------------------------------ set 2: iMessage
def s2():
    tag = "THE VERSE SOMEONE SENDS YOU"
    thread = [
        ("in",  ["you up?"]),
        ("out", ["yeah", "couldn't sleep again"]),
        ("in",  ["read this one out loud.", "twice. i mean it"]),
        ("in",  ["“Casting all your care upon", "him; for he careth for you.”", "1 Peter 5:7"]),
        ("out", ["…okay", "that actually helped"]),
    ]
    cards = []
    for n in range(1, len(thread) + 1):
        im = canvas(stars=False, seed=5)
        thread_header(im, "Mom", "Today 3:12 AM")
        y = 470
        for side, lines in thread[:n]:
            y = bubble(im, lines, y, side=side)
        brand(im, tag=tag)
        cards.append(im)

    im = canvas(seed=31)
    kicker(im, "SHE GOT IT FROM AN APP", 250)
    head(im, ["BE THE ONE", "WHO SENDS", "THE VERSE."], 400, 108, ul=2)
    proof_rows(im, PROOF, 790)
    cta(im, "Get today's verse", 1250)
    brand(im, y=1400, tag=tag)
    cards.append(im)
    return cards, tag


# --------------------------------------------------------- set 3: lock screen
def s3():
    tag = "SIX AM, BEFORE ANYTHING ELSE"
    cards = []

    im = canvas(stars=False, seed=13)
    ny = lockscreen(im, "6:00", "Monday, July 27",
                    "HOLY AFFIRMATIONS",
                    ["His mercies are new", "every morning."], y=360)
    sub(im, ["Swipe to read the rest of the set."], ny + 70, size=38, color=MUT)
    brand(im, tag=tag)
    cards.append(im)

    im = canvas(seed=17)
    head(im, ["BEFORE THE NEWS.", "BEFORE THE", "GROUP CHAT."], 520, 108, ul=2)
    brand(im, tag=tag)
    cards.append(im)

    im = canvas(seed=37)
    verse(im, ["They are new every", "morning: great is", "thy faithfulness."], "LAMENTATIONS 3:23", y=560)
    brand(im, tag=tag)
    cards.append(im)

    im = canvas(seed=41)
    head(im, ["YOUR FIRST", "SCROLL SETS", "THE DAY."], 480, 120)
    sub(im, ["So put one verse in front of it."], 1050)
    brand(im, tag=tag)
    cards.append(im)

    im = canvas(seed=43)
    kicker(im, "HOLY AFFIRMATIONS", 250)
    head(im, ["WAKE UP TO", "SOMETHING", "TRUE."], 400, 112, ul=2)
    proof_rows(im, PROOF, 800)
    cta(im, "Set my 6 AM verse", 1250)
    brand(im, y=1400, tag=tag)
    cards.append(im)
    return cards, tag


# ----------------------------------------------------- set 4: Sunday -> Monday
def s4():
    tag = "KEEP SUNDAY ALL WEEK"
    cards = []

    im = canvas(seed=53)
    head(im, ["SUNDAY", "YOU FELT IT."], 560, 138)
    brand(im, tag=tag)
    cards.append(im)

    im = canvas(seed=59)
    head(im, ["BY TUESDAY", "IT'S GONE."], 560, 138)
    brand(im, tag=tag)
    cards.append(im)

    im = canvas(seed=61)
    head(im, ["YOUR FAITH", "ISN'T WEAK."], 480, 128, ul=1)
    sub(im, ["Nothing repeated it.", "That's a scheduling problem,", "not a heart problem."], 880)
    brand(im, tag=tag)
    cards.append(im)

    im = canvas(seed=67)
    verse(im, ["Thou wilt keep him in", "perfect peace, whose", "mind is stayed on thee."], "ISAIAH 26:3", y=520)
    brand(im, tag=tag)
    cards.append(im)

    im = canvas(seed=71)
    kicker(im, "HOLY AFFIRMATIONS", 250)
    head(im, ["SEVEN DAYS.", "NOT ONE", "MORNING."], 400, 112, ul=2)
    proof_rows(im, PROOF, 800)
    cta(im, "Keep Sunday all week", 1250)
    brand(im, y=1400, tag=tag)
    cards.append(im)
    return cards, tag


# ------------------------------------------------------------------- assembly
def assemble(name, cards, per_card=1.55):
    dur = round(len(cards) * per_card, 2)
    cut = dur / len(cards)
    fd = f"/tmp/ha-frames/{name}"
    shutil.rmtree(fd, ignore_errors=True)
    os.makedirs(fd, exist_ok=True)

    for i in range(int(dur * FPS)):
        t = i / FPS
        idx = min(int(t / cut), len(cards) - 1)
        lt = (t - idx * cut) / cut
        z = 1.0 + 0.04 * lt                      # slow push-in per card
        c = cards[idx]
        cw, ch = int(W / z), int(H / z)
        x0, y0 = (W - cw) // 2, (H - ch) // 2
        c.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.LANCZOS).save(f"{fd}/f{i:04d}.png")

    mp4 = f"{VID}/{name}.mp4"
    subprocess.run([
        FFMPEG, "-y", "-framerate", str(FPS), "-i", f"{fd}/f%04d.png",
        "-f", "lavfi", "-i",
        "aevalsrc=0.20*sin(2*PI*48*t)*exp(-5*mod(t\\,0.775))"
        "+0.04*(random(0)-0.5)*exp(-30*mod(t+0.38\\,0.775)):d=%f" % dur,
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-b:v", "6M",
        "-c:a", "aac", "-b:a", "128k", "-shortest", mp4,
    ], check=True, capture_output=True)
    shutil.rmtree(fd, ignore_errors=True)
    return mp4, dur


SETS = {"ha-3am": s1, "ha-imessage-mom": s2, "ha-lockscreen-6am": s3, "ha-sunday-monday": s4}

if __name__ == "__main__":
    built = []
    for name, fn in SETS.items():
        cards, _tag = fn()
        for i, c in enumerate(cards, 1):
            c.save(f"{CARDS}/{name}-{i:02d}.png")

        for i, c in enumerate(cards, 1):
            cc = c.resize((720, 1280), Image.LANCZOS)
            p = f"{CAR}/{name}-{i:02d}.jpg"
            q = 90
            cc.save(p, quality=q, optimize=True)
            while os.path.getsize(p) > 500 * 1024 and q > 60:   # TikTok carousel hard cap
                q -= 5
                cc.save(p, quality=q, optimize=True)

        mp4, dur = assemble(name, cards)
        built.append((name, len(cards), dur, os.path.getsize(mp4)))

    for n, c, d, s in built:
        print(f"{n:20s} {c} cards  {d:.2f}s  {s/1024/1024:.2f}MB")
