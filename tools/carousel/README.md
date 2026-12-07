# Carousel renderer (brand/carousel.md)
Renders a carousel spec to PNG slides plus a contact sheet. It works in the cloud container and on North's Mac. Fonts are bundled in fonts/ (Noto Sans Thai, DM Sans, OFL).

```
node tools/carousel/render.js pieces/<id>/carousel.json        # -> pieces/<id>/assets/slide-01.png ... contact-sheet.png
```
A line ending in `WARNING` means the text runs into the footer. Cut words in the script; never shrink the font.

## Spec
The default size is 1080x1350 (4:5).
```json
{"width":1080,"height":1350,"handle":"@northh.fx","series":"ระบบเทรดแบบง่าย","slides":[ ... ]}
```
Inline marks in any text field:
- `[word]` puts the word in the accent colour.
- `==word==` highlights the word in a box.
- `[[word]]` underlines the word.
- `**word**` makes the word bold.
- `\n` starts a new line.

Layouts:
- `cover`: `title`, `sub`, optional `size` (headline px), `center`, `dark`.
- `point`: `tag`, `num` ("01"), `title`, `rule` (small divider label), plus any of:
  - `rows`: [{kind: bad|good|best, label, text}] for the ladder frame.
  - `lines`: [...] for short lines.
  - `cols`: [{head, text}, {head, text}], e.g. "ทำไมได้ที่ 1" and "ข้อควรระวัง".
  - `box`: {title, src | placeholder, height} for a mock screen or image.
- `list`: `title`, `items` [[left, right]], `sub`. Use it for the cheat-sheet slide.
- `split`: `top` / `bottom`: {text, photo | photoNote}. This is North's top/bottom photo frame (L-501). Without `photo`, it renders a labelled placeholder.
- `cta`: `pre`, `keyword`, `post`. Dark by default; set `dark:false` for a light one.

Extras on any slide:
- `kicker` (cover): a small handwritten line above the title.
- `note`: {text, at:{right,top|left,bottom…px}, arrow: down|left|right|up, arrowAt (css), rot (deg), size}. A handwritten note in Mali with a drawn arrow.
- `character`: true or {src, at, width, height, placeholder}. North's pixel character. Set `character` once at the spec level (e.g. {"src": "../../brand/character/north.png"}); slides then use `"character": true`. Without src it shows a dashed placeholder.
- `pixels: false`: hides the pixel-stair corners on the cover or CTA.

Look: v2 (Kanit / Anuphan / Mali, paper grain, hard shadows). See the Not-AI checklist in brand/style.md.

Every slide gets progress dots, the handle, "n/N · ปัดต่อ →" and the series name (or its `tag` pill).
Image paths are relative to the spec file. `example.json` is a full 6-slide ladder carousel.
