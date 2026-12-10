---
name: content-run
description: Run the northh.fx content team end to end on one piece, from research to a ready-to-post pack. Use when the owner says "รันทีม", "ทำคอนเทนต์วันนี้", gives a topic to turn into a post, or asks the team to work on the next slot.
---
# Run the content pipeline on one piece

Input (any of): nothing (= next unshipped slot in tasks/calendar.md), a date, a topic or opening, a format (reel / carousel / single).
Read team/handoff.md and brand/niche.md first. Use one subagent per role, in order, each reading the piece folder and writing only its own file. Do not do an agent's job yourself.

## 0. Lessons first
Every agent reads team/lessons/all.md and its own lessons file before working (team/lessons/README.md).

## 0b. Clear the inbox
If the Office artifact tools are available, read `feedback` where handled=false. Any sent-back piece is fixed first: editor turns the note into a fix brief, the right agent fixes, editor re-reviews.

## 1. Plan (manager)
Find or create the piece folder from pieces/_template/. Fill piece.json. If the owner gave a topic, skip to step 3 with it as the opening.

## 2. Research (researcher)
Ranked 3 openings with real pains and verified sources -> 01-research.md.

## 3. Brief (manager)
Pick 1 opening for the slot -> 02-brief.md, every field filled.

## 4. Hook (hook-writer)
10 -> 3 survivors (each with stakes + one big question, 3 different questions; story-loop skill) -> 1 recommended -> 03-hooks.md.

## 5. Script (script-writer)
04-script.md in the format of the brief. Reels: idea, hook, script, CTA, caption only. Write with the story loop and run its checklist and skip-risk pass before handing in (.claude/skills/story-loop, L-007).

## 6. Produce
- Carousel / single image: designer -> 05-design.md + assets/.
- Reel: skip. After the editor passes the script, set status waiting_owner (North shoots and rough-cuts; video-editor runs later on his Mac).

## 7. Review (editor)
Verdict PASS or SEND BACK with numbered fixes per agent. Loop the named agents, max 2 rounds. On PASS: status review, mirror to the Office.

## 8. Publish pack (publisher), only after North approves
If North already approved in this conversation or in the Office: 07-publish.md, status ready. Otherwise stop at review.

## 9. Notion (after approval)
Push the approved piece to North's Notion Content Tracker per team/notion.md: reels as Ready to Record (shoot prep), carousels / single images as Ready to Post.

## Keep the Office live
At the start and end of every step, if the artifact tools are available, update `team/{agentId}` with a one-line Thai `now` and `state` (working / idle / waiting). Append every step to piece.json history.

## Show the owner only
1. The 3 hooks (recommended one marked).
2. The editor's verdict and note.
3. What North needs to do next (approve in the Office, shoot the reel, send a journal entry) with the Office link https://claude.ai/artifact/U3C5dRE2Km7xP7GRWqQT5E.
Everything else lives in the piece folder. Commit the folder when done.

Never post. Never mark anything posted unless North says it is.
