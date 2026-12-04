# Carousel playbook (learned from North's refs, 2026-12-04)

North's view: "the team's carousels feel odd. The ones I like have a real hook and give clear information." Lesson L-006. The refs he sent (contact sheets, for study only, in brand/refs/carousel/):
- colofill "Prompt ห่วย vs ดี vs เทพ"
- colofill "AI Agent 4 ตัว"
- colofill "Claude Code x IG skill"

The rendered example of the team's own version is tools/carousel/example.json. **A carousel is a tool people save, not a story they read.** Reels tell the story (L-102). Carousels hand over information the viewer can use, one clear piece per slide.

## What the refs do (copy the craft, never the content or look of their brand)
1. **The cover is a promise + curiosity, in 3-6 big words.** Examples:
   - "Prompt ห่วย vs Prompt ดี vs Prompt เทพ"
   - "ใช้ AI Agent มาครบ 4 ตัว งานไหนควรใช้ตัวไหน?"
   - "ทำไอจีคนเดียวไม่เหนื่อยอีกต่อไป ถ้ามี skill นี้"

   One or two words are in the accent colour. Under the headline sits one small line that adds proof or a stake: "95% ของครีเอเตอร์ใช้ AI ผิดวิธี", "จากที่เคยใช้เองมาทุกตัว", "ฟรีทั้งชุด 13 ตัว". There is no paragraph on the cover.
2. **One frame repeats on every middle slide.** The same layout runs on slides 2 to N-1, so the reader learns it once and then just swipes. Frames that work:
   - **Ladder / compare:** ✕ bad, ✓ good, ★ best. Each row is a short label plus one line, and the best row is highlighted.
   - **Ranked:** big title, then a ranking row (🥇🥈🥉), then two columns: "ทำไมได้ที่ 1" and "ข้อควรระวัง". One honest downside on every slide builds trust.
   - **Problem → fix:** a tag such as "ติดที่ 1 · ฮุค", then a headline "คิดฮุคไม่ออก ใช้ /ig-reel", then a small diagram or screen, then 2 lines of explanation.
3. **Numbered sections (01, 02, 03) plus a tag pill** on each slide, so the viewer knows where they are and how much is left.
4. **Information is concrete.** Use real examples, real numbers, real names and the actual words to copy. "เข้าเมื่อราคาถึงโซน + ปิดแท่งยืนยัน" beats "มีจุดเข้าที่ชัดเจน". Each slide gives one thing the viewer could use today.
5. **Dense but glanceable.** Each slide holds one point, usually a headline plus 3 short rows or 2 columns of 2-4 lines, with clear hierarchy: big title, small label, body. It reads in about 3 seconds per slide even when it carries real info (L-105, L-502).
6. **Navigation chrome:**
   - Progress dots or "1/7" top right.
   - "ปัดต่อ →" on every slide except the last.
   - The handle on every slide.
   - The same margins on every slide.
7. **The second-to-last slide is a cheat sheet or answer** ("ไม่มีตัวไหนดีที่สุด มีแต่ตัวที่เหมาะกับงานของคุณ" plus a "อยากได้... → ใช้..." list). This is the slide people save.
8. **The last slide is the CTA**, in high contrast (dark background), with one action: "กดเซฟโพสต์นี้ไว้", or a keyword: "พิมพ์ว่า 'ไกด์' เดี๋ยวส่งรายละเอียดไปให้", "คอมเมนต์คำว่า IG". One extra line says why to act.
9. **Visuals are simple and consistent:**
   - One background colour, one accent colour, a heavy Thai headline font.
   - Simple mock screens and boxes instead of stock photos.
   - Small brand characters or icons repeated across slides.

## Formats the team uses (pick in the brief: `Carousel frame:`)
| Frame | Good for | Slide pattern |
|---|---|---|
| **Ladder** (ห่วย / ดี / ทำตามได้จริง) | plans, rules, journaling, risk | cover → 3-5 × (01 title + ✕ ✓ ★ rows) → cheat sheet → CTA |
| **Ranked / compare** | tools, sessions, setups, habits | cover → one item per slide (rank row, "ทำไมได้ที่ 1", "ข้อควรระวัง") → "อยากได้... → ใช้..." → CTA |
| **Problem → fix** | mistakes, "ติดตรงไหนใช้อะไร" | cover → per slide: tag "ติดที่ N", problem line, fix, small mock screen/diagram, 2 lines → summary → CTA |
| **Myth vs fact** | belief shifts (TOFU) | cover → per slide: "ที่คนเชื่อ" vs "ที่จริง" with a source if it's research → takeaway → CTA |
| **Checklist / template** | save-bait, lead magnet | cover → one checklist item per slide with an example → full checklist slide → keyword CTA |
| **Split photo** (North's own, L-501) | "the boring habit vs the day it costs you" | each slide top/bottom photos with white text; still a hook cover and a CTA slide |

## Look: polished, not AI (L-505)
Follow the v2 look and the Not-AI checklist in brand/style.md: paper grain, heavy Kanit headlines, hard shadows, one accent colour, a human touch such as a handwritten note, marker highlight or North's character. No gradients, glows or emoji decoration. North's pixel character (made in a separate thread) goes on the cover and/or CTA slide via `character`. Until the art exists, a placeholder marks the slot.

## Writing rules
- **Cover (hook-writer):** 3-8 words, one accent word, plus one proof or stake line (≤ 10 words). Use the number only if the slides have exactly that many items. The cover opens a loop the cheat sheet closes (brand/retention.md).
- **Slide 2 hooks too.** IG re-shows carousels from slide 2, so slide 2 is the first item, never a slow intro.
- **Body (script-writer):** each slide has a title of 2-5 words and at most 3 rows or 2 columns. A row is at most about 12 Thai words. Write real examples, not advice words. Spoken Thai (L-001). No story narration (L-105).
- 6-8 slides. Every middle slide uses the same frame. The cheat sheet comes second to last, and the CTA comes last (one action, L-004, plus a save cue mid-way, brand/retention.md).
- Every claim has a source (research slides name the study and the number, L-103).

## Deliverable: rendered slides, not only a script (North, 2026-12-04)
A carousel is only reviewable as images. The designer renders every carousel with `tools/carousel/` (or North's split-photo frame with placeholders until he sends photos):
1. The script-writer writes the slide text. The designer turns it into `pieces/<id>/carousel.json` (layouts: cover, point, list, split, cta; see tools/carousel/README.md).
2. Run `node tools/carousel/render.js pieces/<id>/carousel.json`. It writes `assets/slide-01.png`… plus `assets/contact-sheet.png`. Fix every WARNING by cutting words, never by shrinking the font.
3. Look at the contact sheet before handing over (glance test: can you get each slide in 3 seconds?).
4. Upload the slides to the Office (piece.slides, in order) and attach them to the Notion page. North reviews the images, not the text.
Photo slides use a labelled placeholder ("รูป: North ที่โต๊ะ แสงม่วง") until North sends photos. Re-render when he does.
