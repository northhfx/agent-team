# Today's design: Thu 3 Dec 2026, Carousel "เทรดแล้วเครียด" (8 slides)
Designer · Source copy: tasks/today-script.md (used verbatim) · Style: brand/style.md (photo-based)
Previews (placeholder photos, no faces): /home/user/output/carousel/slide-01.png ... slide-08.png

## Style note: script vs locked style
The script's "Global design notes" ask for a flat #0f0f12 background. brand/style.md has since been rewritten to PHOTO-BASED, and the locked style wins. So: real photos underneath, overlays from patterns 1-6, and the script's colour intent mapped onto those overlays:
- Yellow-on-dark highlight (slide 1 "5 เรื่อง") becomes purple bold on the white macOS card, because yellow text on a white card fails contrast. Yellow stays for Notes UI and for text placed straight on photos (slide 7 if/then line).
- The kicker and note text that the script puts in muted #9a98a6 use grey #6b6b6b on cards and #8a8a8a on the white slides.
Number badges 1-5 look the same on slides 2-5: purple #5e17eb circle 60px, white DM Sans Bold 32. This keeps each question linked to its answer, as the script asks.

## Global build (Canva)
- Canvas 1080x1440. Safe margin 96px on all sides; the footer sits in the 56px band below it.
- Photo: fill the canvas, then add a black overlay at 18-30% so the card or caption reads. For struggle shots, add a slight purple tint. Blur any monitor that shows prices or P&L. No readable charts.
- Fonts: Thai = Noto Sans Thai (ExtraBold 800 for headlines, Bold for questions, Medium for sublines). Latin, numbers and "SL" = DM Sans.
- Card: white, radius 24, width 888 (x 96 to 984), soft shadow (0 24 60, black 35%). Card inner padding is 56px left/right.
- Notes bar (pattern 1/3): "‹ Notes" DM Sans Medium 30 in #eabf41 at the top-left (36px in, 30px down). Share and "..." circle icons in #eabf41 at the top-right.
- macOS bar (pattern 2): dots 24px, gap 14: #ff5f57, #febc2e, #28c840.
- Highlight: #ad7af8 box behind the text, radius 10. Text inside is #5e17eb.
- Footer: "northh.fx" bottom-left and "n/8" bottom-right, DM Sans Medium 24. White at 82% on photos, #8a8a8a on white slides. Baseline about 56px from the bottom.
- Emoji: no more than one per slide, centred on the card's top edge (half on, half off) so it never covers the Notes icons.

---

## Slide 1/8 HOOK · Pattern 2 macOS window card + cursor
Photo: night desk shot. You at the desk with head in hands or rubbing your eyes, purple ambient light, monitors glowing but blurred. Keep the subject in the top third. The card covers the middle.
- Card top y=430, height about 530.
- Headline (Noto Sans Thai 800, 86px, line height 1.38, 2 lines):
  Line 1: เทรดแล้วเครียด
  Line 2: **ไม่ใช่เพราะใจไม่แข็ง** with an #ad7af8 highlight box, text #5e17eb.
- Subline (Medium 38, grey #6b6b6b, 34px below the headline, 2 lines):
  แต่เพราะไม้เดียว เราต้องตัดสินใจสดๆ **5 เรื่อง** (purple #5e17eb ExtraBold)
  ตอนกราฟกำลังวิ่ง
- Accent: black macOS arrow cursor (white stroke), about 74x96, tip resting on the card's bottom-right corner.
- Cue: "ปัดดู →" in white Medium 28, right-aligned at y about 1310, above "1/8".

## Slide 2/8 VALUE · Pattern 1 iOS Notes card
Photo: over-the-shoulder at the desk at night. Hand on mouse, finger hovering over the click, screen blurred. The moment just before entry.
- Card top y=400. Emoji 🤔 on the top edge, centred.
- Headline (800, 62px, 2 lines): ก่อนกดเข้า / ต้องตอบสดๆ 2 ข้อ (keep "2 ข้อ" together on one line).
- Two rows separated by 2px #eee hairlines. Each row is a badge plus the question in Bold 50:
  (1) เข้าดีไหม?
  (2) SL ไว้ตรงไหน?

## Slide 3/8 VALUE · Pattern 1 iOS Notes card (tighter)
Photo: close-up, hand on chin, staring at the screen, tense jaw, purple and blue monitor light on your face. Optional: two stacked photos (top/bottom) to add to the crowded feeling.
- Card top y=330, same card as slide 2 but with tighter row padding (18px instead of 24px). This is on purpose, to feel crowded.
- Emoji 😮‍💨 on the top edge, centred.
- Headline (800, 62px, 1 line): เข้าไปแล้ว ยังเหลืออีก 3 ข้อ
- Rows: (3) เลื่อน SL ไหม? · (4) ตัดก่อนดีไหม? · (5) เติมไม้ไหม? in Bold 50.
- Kicker inside the card at the bottom: ทุกข้อ ตอบตอนใจเต้นแรง (Medium 32, grey).

## Slide 4/8 VALUE · Pattern 5 Tweet/profile card (checklist)
Background: plain white slide. Photo: your round profile photo only (120px circle).
- Block starts at y=240, inside the 96 margins.
- Profile row: avatar 120, then "northh.fx" DM Sans Bold 40 with blue verified tick #1d9bf0, and "@northwachirawit" Regular 30 grey underneath.
- Title (800, 64, centred, 70px below): ย้ายทั้ง 5 ข้อ / ไปตอบไว้ก่อน**ตลาดเปิด** ("ตลาดเปิด" in the #ad7af8 highlight box).
- Checklist rows (2px #eee separators). Each row is an empty checkbox (rounded square, 3.5px #5e17eb stroke), then the badge, then text in Bold 44:
  (1) เข้า เฉพาะตอนครบเช็กลิสต์ / **ไม่ครบ = ไม่เข้า** (purple)
  (2) SL อยู่ที่ ______ / ตั้งก่อนกดเข้าเสมอ
- Blank "___" = 150px purple line, 4px thick, sitting on the baseline.

## Slide 5/8 VALUE · Pattern 5 (identical layout to slide 4)
Same white background, same profile row at the same position, same title size. Duplicate slide 4 in Canva and swap only the text.
- Title: เช็กลิสต์ (ต่อ)
- (3) เลื่อน SL ได้ เมื่อ ______ เท่านั้น
- (4) ตัดก่อน SL เมื่อ ______ เท่านั้น
- (5) เติมไม้ เมื่อ ______ / หรือไม่เติมเลย
- Note centred under the list: เติมช่องว่างด้วยกฎของตัวเอง (Medium 32, #8a8a8a).

## Slide 6/8 REFRAME · Pattern 4 Plain caption on photo
Photo: casual outdoor portrait, white shirt, natural light, greenery behind, relaxed face. This is the calm "after" mood. Subject in the upper half. Add a bottom-up dark gradient (0 to 45%) so the caption reads.
- Caption block, centred, starting y=780 and ending above y=1240. White with a soft shadow.
- Headline (800, 72, 2 lines): ระบบที่ดี / **ไม่ต้องอาศัยใจแข็ง** (#ad7af8 text, no box).
- Three lines, Medium 40, line height 1.75, no bullets:
  ตอนกราฟวิ่ง ไม่ต้องคิดใหม่
  แค่เปิดดูว่าเราเขียนไว้ว่าอะไร
  เรื่องให้ทะเลาะกับตัวเอง จะเหลือน้อยลง

## Slide 7/8 PROOF · Pattern 3 Text-select highlight in Notes card
Photo: close-up of your journal or Notion pre-market checklist on a tablet or notebook. Handwriting OK. No prices or levels visible.
- Card top y=250.
- Headline (800, 60): ไม่ใช่แค่ความรู้สึก
- Body (Medium 36, #333, controlled line breaks):
  มีงานวิจัยเรื่องการวางแผนแบบ / "ถ้า... แล้วจะ..." ไว้ล่วงหน้า
  พบว่าช่วยให้คนทำตามที่ตั้งใจได้ / ดีกว่าแค่ตั้งใจเฉยๆ
- Selected sentence (Bold 40): เช็กลิสต์ก่อนตลาดเปิด / ก็คือแผน "ถ้า... แล้วจะ..." ของเทรดเดอร์
  Style: #ad7af8 at 45% behind the text. Purple caret handles: a 4px bar with a 16px dot on top at the start and a dot on the bottom at the end.
- iOS bubble above the selection: dark #2c2c2e pill "Copy | Select All | Look Up" (DM Sans Medium 28), with a small down-pointer.
- Below the card, on the photo at y about 1180: "ถ้า ____ → แล้วจะ ____" in yellow #eabf41 Bold 46 with yellow underline blanks.

## Slide 8/8 CTA · Pattern 1 iOS Notes card + icons
Photo: relaxed at the desk with a soft smile, warm lamp light, maybe coffee. Daytime or golden hour so the deck ends calm.
- Card top y=470. Emoji 🔖 on the top edge, centred.
- Row 1: purple outline bookmark icon (54px), then headline 800 62: เซฟไว้ เปิดดูก่อนตลาดเปิด
- Hairline, then Row 2: purple outline comment-bubble icon (50px), then Bold 42: ข้อไหนใน **5 ข้อ** (purple) / ที่ทำให้เราเครียดที่สุด?
  Under it, Medium 36 grey: คอมเมนต์บอกกันหน่อย
- No follow push, no Mentorship.

---

## Pattern rotation
2 macOS → 1 Notes → 1 Notes → 5 Profile → 5 Profile → 4 Caption → 3 Text-select → 1 Notes. Pattern 6 is not used (it is meant for manifesto posts).

## Photo shot list for the creator (7 photos + avatar)
1. Night desk, head in hands, purple light (s1)
2. Over-shoulder, hand on mouse, screen blurred (s2)
3. Close-up, hand on chin, tense, monitor glow (s3)
4. Profile avatar, already exists (s4, s5)
5. Outdoor portrait, white shirt, greenery (s6)
6. Journal / Notion checklist close-up (s7)
7. Relaxed at desk, soft smile, warm lamp (s8)

## Layout audit (preview build)
Run automatically on all 8 slides. Checked: cards, captions and blocks inside the 96px safe area; nothing outside the canvas; no element overlaps another (label, card, caption, cue, footer, if/then line); no text overflow. Result: 8/8 pass. Visual fixes made during the audit: the emoji was moved off the Notes share icon (s3), the orphaned "ข้อ" was fixed (s2), and bad Thai line breaks were fixed (s7). The cursor overlaps the s1 card corner on purpose.
In Canva, re-check after dropping in real photos: the face must not sit under the card, and the footer must stay readable (raise the overlay if the photo is bright at the bottom).
