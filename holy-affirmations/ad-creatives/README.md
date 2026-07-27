# Holy Affirmations — slideshow creative batch (2026-07-27)

Four narrative card sets, 21 cards, built to be cut into slideshows.

## What's in here

| Folder | Format | Use it for |
|---|---|---|
| `cards/` | 1080×1920 PNG | Master stills. Drop into CapCut / TikTok slideshow / Reels. |
| `carousel/` | 720×1280 JPG, ≤500KB | TikTok native Carousel upload (swipeable, music required). |
| `video/` | 1080×1920 MP4 | Already-assembled slideshows — upload as-is. |

## The four sets

**`ha-3am`** (5 cards) — the proven angle. `ha-anxiety-slideshow` is carrying ~84% of
account spend at $4.00 CPI with no fatigue, and this is the same nerve: the hour you're
awake and not okay. Arc: 3:47 AM → you meant to pray, you opened your phone → verse →
one verse, out loud, twice → the app.

**`ha-imessage-mom`** (6 cards) — the format that already has three variants live
(`ha-anxiety-imessage`, `ha-imsg-mom-3am`, `ha-imsg-group-sunday`). A 3:12 AM thread with
Mom that builds one bubble per card, so the slideshow reads like a screen recording.
Ends on "be the one who sends the verse."

**`ha-lockscreen-6am`** (5 cards) — `ha-anxiety-lockscreen` has the best CPI in the
account ($1.69, small sample). Lock screen at 6:00 with the Lamentations notification —
the same line as the 7.47% CTR organic-caption ad.

**`ha-sunday-monday`** (5 cards) — new angle, same voice. Sunday you felt it → by Tuesday
it's gone → your faith isn't weak, nothing repeated it → verse → seven days, not one
morning. Aimed at the retention story rather than the crisis moment.

## Design system

Night-to-dawn palette: midnight `#0B0E1A`, warm gold accent `#E9BB6E`, cream ink.
Serif italic is reserved for scripture — nothing else uses it, so a verse always reads as
a verse. Layout skeleton, safe zones and copy rules are inherited from the
`mog-ad-creatives` pipeline; palette, hero components and hook bank are new.

Scripture is KJV (public domain) so nothing here carries a translation licence.

## Compliance notes

- No claim that the app treats, reduces or cures anxiety. Anxiety appears only as a
  described moment ("3:47 AM, awake again"), never as a condition the app fixes.
- "Your faith isn't weak" is deliberate — the failure is framed as scheduling, never as
  the reader's spiritual deficiency. No shaming.
- `3-day free trial. Cancel in Settings.` matches the trial shipped 25 Jul. If the trial
  config changes, change this line or drop the row.
- Lower-half elements (proof rows, CTA, brand, notification card, verse card) stay inside
  x 100–940 to clear TikTok's engagement rail. Headlines sit in the upper half and use a
  900px box.

## Rebuilding

```
pip install pillow imageio-ffmpeg
python3 scripts/build_ha_slideshows.py
```

Edit one line in `build_ha_slideshows.py`, rerun, re-check. Keep hooks stable across
visual variants so tests isolate one variable.
