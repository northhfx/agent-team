# Approved pieces -> Notion (North's shoot board)

Target: Notion "Content Tracker" database in Content Growth OS
- Database: https://app.notion.com/p/0bc9aa09dd7082ca8d0b81cdbf0682fe
- Data source: collection://0a19aa09-dd70-8218-b3e7-878ea5f7cdea
- Page layout to copy: "VDO #5" https://app.notion.com/p/3619aa09dd708071be70ee0a78b6e045

## When
Only after North approves the piece in the Office (feedback verdict "approve", or he approves in chat). Never for drafts. One Notion page per piece: before creating, search the data source for the piece title; if it exists, update it instead. Save the page URL in piece.json as `notionUrl`.

## Properties
| Notion | Value |
|---|---|
| Name | piece title (Thai) |
| Status | reel: `Ready to Record`. carousel / single image: `Ready to Post` (after the publisher pack) |
| Hook | the chosen spoken hook |
| Format | edit-origin / freeze-mindset -> `YAP`; edit-drawing or whiteboard -> `Whiteboard`; text-reel / second-reel-rectangle -> `Text-Over Video`; carousel -> `Carousel`; single image -> `Single Post` |
| Pillars | 1 -> `Psychology / Mindset`, 2 -> `Simple System`, 3 -> `Identity Shift`, 4 -> `Real Journey` (use `Risk Management` or `Backtest & Journaling` if the brief is clearly about that) |
| Location | from the script's Location line if set: ห้องกาแฟ, Whiteboard, โต๊ะไม้นอกบ้าน, โต๊ะคอมห้องทำงาน, ตู้เย็น (freeze-mindset), บนรถ. Leave empty if unsure |
| Types | TOFU for reach pieces (default), MOFU for system / how-to, BOFU only for Mentorship pieces North asked for |
| Publishing Date | the calendar slot date |
| Filming Date | leave empty (North sets it) |

## Page body (same shape as VDO #5, Thai)
```
Reference: <sources from the brief, or ->
Notes: Edit style: <ii23 style> · piece: pieces/<id>/

---
**Topic Idea: <angle>**
### คลิปนี้ทำให้ใคร
ใครดู / เขากำลังคิดว่า / เขาจะได้อะไร / ให้เขารู้สึกว่า / ให้เขาทำอะไรต่อ / ที่มาของไอเดีย
**Hook: <spoken hook>**   (on-screen text on the next line)
**Story:** <spoken lines, paragraph per beat; on-screen text in italics under each beat>
**Call To Action:** <CTA>
**Caption:** <caption>
```
Carousels: replace Story with the slide text, one paragraph per slide, and link the exported slides.
