# Team <-> Content Growth OS (Notion)

Read brand/content-growth-os.md first. Tracker: collection://0a19aa09-dd70-8218-b3e7-878ea5f7cdea

## Lifecycle of a team piece in the tracker
| Team event | Notion |
|---|---|
| editor PASS (piece goes to the Office for review) | create page, Status `Draft` |
| North sends back | stays `Draft`, page updated after the fix |
| North approves a filmed reel | `Ready to Record` (+ shoot notes) |
| North approves a carousel / single / text reel | publisher pack, then `Ready to Post` |
| video-editor finishes the edit | `Editing` while working, `Ready to Post` when the editor passes it |
| North confirms posted | `Done`, Content URL if he gives it |

One page per piece. Before creating, query the tracker for the piece title; if it exists, update it. Save the page URL in piece.json as `notionUrl`. Put `team: pieces/<id>` in the Notes line so pages the team owns are easy to find. Never touch North's own pages.

## Properties
| Notion | Value |
|---|---|
| Name | piece title (Thai) |
| Hook | the chosen spoken hook |
| Format | edit-origin / freeze-mindset -> `YAP`; edit-drawing / whiteboard -> `Whiteboard`; text-reel / second-reel-rectangle -> `Text-Over Video`; carousel -> `Carousel`; single image -> `Single Post` |
| Pillars | one of the 6 (map in brand/content-growth-os.md) |
| Location | from the script's Location line; ตู้เย็น for freeze-mindset; empty if unsure |
| Types | the brief's funnel stage (TOFU / MOFU / BOFU); BOFU only in launch or lead-magnet mode or when North asked |
| Publishing Date | calendar slot date; empty for bank pieces |
| Filming Date | leave empty (North sets it) |

## Page body
Use the tracker template from brand/content-growth-os.md, filled in Thai:
- Reference: sources from 01-research.md
- Notes: `team: pieces/<id>` · Edit style · Hook formula · Structure · CTA formula
- Topic Idea, the full Content brief block (คลิปนี้ทำให้ใคร, ใครดู, เขากำลังคิดว่า, เขาจะได้อะไร, ให้เขารู้สึกว่า, ให้เขาทำอะไรต่อ, ที่มาของไอเดีย, **Key message**), funnel stage and DM keyword if any, carousel slide images (upload slide-01… with the Notion file-upload tools and put them in order at the top of the page body; if upload isn't possible, link the Office piece), the Retention plan (main loop, CTA spots, pinned comment text, series + which piece it links to), Hook (+ on-screen text), Story as Context / Conflict / Turning Point / Resolution with the spoken lines under each, Call To Action, Caption.
- Carousels: Story = slide text, one bullet per slide; link the exported slides.
- Research pieces: a "หลักฐานงานวิจัย" heading with the evidence images attached (file upload) and their links (team/evidence.md).
- If the Office added a "พร้อมโพสต์ (คนเตรียมโพสต์)" section, add it at the end.
