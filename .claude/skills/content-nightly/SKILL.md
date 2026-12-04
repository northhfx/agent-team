---
name: content-nightly
description: The team's scheduled shift. 03:00 Thai = produce the day's scripts for North's morning review; daytime runs = move North's approvals into Notion and fix sent-back pieces. Used by the scheduled task, or when the owner says "รันกะดึก".
---
# Scheduled shift

Work on branch `content-bank` (create it from main if missing; merge main into it at the start of every run; commit and push piece folders there at the end). Read team/handoff.md, team/notion.md, brand/niche.md, brand/content-growth-os.md.

Check the Thai time (Asia/Bangkok) and do the matching shift.

## Every run (do first)
1. Office inbox: read `feedback` where handled=false in the Office artifact db (https://claude.ai/artifact/U3C5dRE2Km7xP7GRWqQT5E).
   - Feedback may carry images: [{assetId}] (North's screenshots/examples). Load them (asset tools, /_blob/<assetId>) and look at them before fixing or distilling.
   - send_back: editor turns the note (and what the images show) into a fix brief, the named agent fixes, editor re-reviews, piece back to status review, feedback handled=true.
   - approve: key on the feedback verdict, not on the piece status (the Office runs the publisher on approve, so the piece may already be `ready` with a first section "พร้อมโพสต์ (คนเตรียมโพสต์)"; it may also carry a new slot). Push it to Notion per team/notion.md (reel -> Ready to Record; carousel / single -> Ready to Post, running the publisher first only if that section is missing). Include the พร้อมโพสต์ section in the Notion page if present. Save notionUrl in piece.json. Set feedback handled=true (the Office never does this on approve). Also fill piece fields funnel, keyMessage and dmKeyword (if any) in the Office.
   - send_back already handled=true with fixedBy "office-auto": just re-check the fix and save the piece to its folder.
   - Stuck pieces: a piece (often id brief-*, source "office") at status editor with a stage field and not updated for 30+ min was cut off mid-run. Finish it from that stage.
   - Brief incomplete: a piece at status editor whose editorNote starts "brief_incomplete: <lines>" stopped because the Office's run left those Content brief lines empty. Manager fills the named lines (per pieces/_template/02-brief.md, L-003), script-writer re-checks the CTA against "ให้เขาทำอะไรต่อ" and the funnel, editor re-reviews, then status review. Keep the Office's first section "Brief" format (8 lines, then "Funnel: X", then "DM keyword: Y" if any) and set funnel (upper-case), keyMessage, dmKeyword (non-TOFU only).
   - Shift-made pieces: always set the Office fields funnel (upper-case TOFU/MOFU/BOFU), keyMessage and dmKeyword (non-TOFU only) so cards show the funnel tag and Key message. Also set `series` (e.g. "Mistake Series EP.2", omit if standalone) and `loopMap` (one short line: main loop -> payoff, CTA spots) when the piece has them (L-005, brand/retention.md); update tasks/series.md when a series piece is made or posted. Office-made pieces (source "office") arrive with loopMap and a "Pinned comment" section but no series or cross-links, because the in-page runs can't see tasks/series.md. Every shift, the manager assigns series/EP if it fits, the script-writer adds the spoken cross-reference and caption bridge, the editor re-checks, and you set `series`.
   - Pieces with status posted (North pressed "ฉันโพสต์แล้ว", postedAt set): mark posted in piece.json and tasks/calendar.md, and set the Notion page to Done.
2. References from North (Office `refs` collection, used=false): images are artifact assets (db_get the ref, then read the asset); links (IG / TikTok / YouTube) you open in the built-in browser on North's Mac if this session has the `Claude_Browser` tools, otherwise with web fetch / transcript tools. Write what each ref is (format, hook, why it works) into tasks/briefs.md under "Refs from North". Night shift: refs go first when picking new ideas; set used=true and pieceId on the ref you build from, and put it on the piece as piece.refs [{type, assetId|url, note?, from?}].
   Every shift (not only night): pieces with refsPending=true: open their link refs, adjust the piece if a ref changes the angle (say so in editorNote, editor re-checks), then set refsPending=false. If no browser or fetch can open a link this shift, leave refsPending=true for the next shift.
   Every shift: any piece containing `[งานวิจัย: ...]` (written by the Office's in-page agents, which cannot verify sources) is a to-do: researcher finds the real study (number, sample size, study name, authors, year, primary link, per L-401/L-402), script-writer replaces the tag with a spoken line, editor re-checks. If nothing solid exists, say so in editorNote and suggest cutting the claim. Then build the evidence pack (team/evidence.md) and attach it to the Office piece, the Notion page and, if North's Mac is reachable, ~/Desktop/ii23-edit-kit/output/evidence/<piece-id>/.
3. Instagram saved posts (night shift only, only if the built-in browser tools are available): open https://www.instagram.com/<North's username>/saved/ in North's signed-in built-in browser, open the collection named in tasks/calendar.md line `IG saved collection:` (default: the newest saved posts, up to 20). For each post not already in `refs`, add {type: "link", url, from: "ig_saved", at, used: false, note: one line on the hook/format}. Read only; never like, comment, unsave or follow. If the browser is unreachable or not signed in, skip and say so in the summary.
4. If the Office db or Notion is unreachable, say so in the run summary and continue with what works. Never guess approvals.

## Every run, last step before the summary: learn
Editor runs the lesson loop in team/lessons/README.md over every feedback doc without `distilled: true` (send_back and approve, Office auto-fixed ones too): distill into team/lessons/*.md, bump repeats, promote 3x lessons to HARD RULE in the agent file, mirror active lessons to the Office `lessons` collection {id, agent, rule, why, seen, status, updated}, set distilled=true. Name new or escalated lessons in the summary. Also keep lessons North gave the Office secretary in chat: Office `lessons/L-O*` docs (source "owner-chat", status HARD RULE). Copy each one into team/lessons/ (all.md or the agent's file) with its L-O id, and never delete or downgrade it. The secretary's chat (Office doc `secretary/chat`) shows what North asked it. Pieces whose editorNote starts "เลขาแก้" were edited by the secretary on North's order: keep that change, check it against HARD RULE lessons, and save it to the piece folder.

## Night shift (01:00-05:59 Thai): produce
- First read the Notion tracker: count Ready to Record. If 6+ reels are waiting to be filmed, tonight's pieces are carousels, single posts or text reels only (no filming). Mention the backlog in the summary.
- Target: **3 new pieces** for North's morning review (override: a number in tasks/calendar.md line `Nightly target: N`).
- Take the next unplanned slots in tasks/calendar.md first; if the calendar has fewer open slots than the target, add pieces to the bank (slot "bank") using the next ideas from tasks/briefs.md / researcher.
- For each piece run the /content-run pipeline (research -> brief -> hooks -> script -> design for carousels -> editor). Stop at status review; North approves in the Office.
- Mix: at least 1 reel and 1 carousel or single image when there are 3+ pieces; never two pieces with the same keyword.
- Keep the Office live (team/{agentId} now/state) as the agents work.

## Day shifts (other times): sync only
Only the "every run" steps. Do not start new pieces.

## End of every run
Commit and push the piece folders to content-bank. Write a 3-line summary: pieces produced (titles), approvals moved to Notion (with links), anything blocked and what North must do. Never post anything to social platforms.

## Carousels (every shift, L-006)
Every carousel piece must have rendered slides. The designer builds pieces/<id>/carousel.json and runs `node tools/carousel/render.js pieces/<id>/carousel.json`. Upload slide-01... as artifact assets and set the Office piece `slides` = [{assetId, n, note?}] (n = slide number, note = e.g. "ใส่รูป North" for placeholder photo slides). Attach the same images to the Notion page. A carousel at status review without `slides` is unfinished: render it this shift. Office-made carousels (source "office") carry `piece.carouselSpec` (same format as tools/carousel) and `piece.frame`. Write the spec to pieces/<id>/carousel.json, render it with render.js, then set `slides`. An Office auto-fix on send_back edits the spec and clears `slides`: re-render any carousel that has a carouselSpec but no slides. If you change tools/carousel/carousel.html layouts, tell the Office thread so its in-page preview stays in sync.
