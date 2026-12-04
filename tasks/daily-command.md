Run my trading content team for today (Thai time).

1. manager: read tasks/calendar.md and assign today's work.
2. researcher: if we need new openings, deliver the ranked 3.
3. hook-writer then script-writer then designer, in order, on today's piece.
4. publisher: prep the posting checklist for tonight's slot.

Use one subagent per role. Show me only: the manager's assignment list, the
3 hooks, and the final checklist. Everything else goes to the tasks/ files.

## Reel / clip requests
For clips the owner shoots and edits himself. Deliver only: idea, hook, script (spoken lines + on-screen text), CTA, caption.
No covers, no shot lists, no mockups, no designer step unless asked.

## Editing department (video-editor)
- Runs on the owner's Mac (Claude desktop app or `claude` in a terminal there), because CapCut and the owner's CapCut editing skill live there. A cloud session cannot see CapCut.
- Trigger: the owner says "ตัดเบื้องต้นเสร็จแล้ว" (optionally naming the project), or sends the rough cut in chat. Then: video-editor finishes the edit with the owner's CapCut skill against tasks/reel-scripts.md, editor checks it, result goes to the Office as kind "ตัดต่อ", status "review".
- Never post, never overwrite the original project.

## Office dashboard (review board)
URL: https://claude.ai/artifact/U3C5dRE2Km7xP7GRWqQT5E
- Flow: specialists -> editor review -> piece written to the Office db (`pieces`, status "review") -> owner approves or sends back (writes to `feedback`).
- Send back in the Office: the page fixes the piece right away (Editor rewrites from the owner note via sample, status back to "รอคุณตรวจ", feedback handled=true, fixedBy "office-auto"). If it cannot, the piece stays "ตีกลับ" and the 8:00 shift fixes it. The 8:00 shift also re-checks auto-fixed pieces and saves them to tasks/.
- Brief box ("สั่งงานทีม"): the owner types a topic (or leaves it blank) and picks Carousel / Reel / Single image. The page runs researcher > hook-writer > script-writer > editor via sample, writing each step to the piece (`stage` research|hook|script|editor) and to team/{id}.now, and the characters walk the handoff in the office. Result lands in "รอคุณตรวจ". Pieces from the brief box have id `brief-*` and `source: "office"`.
- After approve, the publisher runs in the page: adds section "พร้อมโพสต์ (คนเตรียมโพสต์)" (slot, IG + FB captions, pre-post checklist), status "ready". The owner presses "ฉันโพสต์แล้ว" -> status "posted", postedAt. The team never posts.
- 8:00 shift: also pick up any piece still status "editor" with a `stage` that is older than 30 min (the page closed mid-run) and finish it from that stage; prep any "approved" piece the page could not prep.
- Refs: the owner attaches images (stored as artifact assets, served at /_blob/<assetId>) and links (IG, TikTok, YouTube) in the brief box or the secretary chat. Each goes to collection `refs` {type: image|link, assetId?, url?, from: brief|chat, at, used, pieceId?}; a piece made from them carries `refs` [{type, assetId|url}]. The page can show images to Claude but cannot open links: each shift should open unused link refs with a browser, note what is useful, and use unused refs when picking new ideas, then set used=true and pieceId.
- Secretary chat: knows brand/niche.md (embedded copy in dashboard/index.html BRAND, update it when niche.md changes), rules, funnel, retention, all lessons, every piece and the open one. Tools: get_piece, open_piece, edit_piece, approve, send_back, start_brief, prep_post, mark_posted, add_lesson (writes lessons/L-O* status HARD RULE, source owner-chat), save_ref. History in doc secretary/chat {msgs}.
- Collections: pieces {title, kind, pillar, slot, status: editor|review|sent_back|approved|ready|posted, stage, order, editorNote, sections[{label,text}], updated, postedAt, refs, notionUrl, funnel: TOFU|MOFU|BOFU, keyMessage, dmKeyword, evidence}; first section label "Brief" (8 lines + Funnel + DM keyword) team {order, th, name, now}; feedback {pieceId, verdict: approve|send_back, note, at, handled, images?[{assetId}]}.
