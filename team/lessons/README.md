# Lessons — how the team gets smarter

Every time North sends something back, rejects an idea, or edits our work, it becomes a rule here, so nobody makes the same mistake twice.

## Files
- `all.md` — rules for every agent (voice, Thai wording, hard lines)
- `<agent-id>.md` — rules for one role (researcher, hook-writer, script-writer, designer, manager, editor, video-editor, publisher)
- Video edits also have the ii23 kit's own `references/lessons.md` per style; the video-editor reads both.

## Lesson format
```
- **L-012** <rule, one line, written as what to do>
  - Why: "<North's own words>" (piece-id, date)
  - Seen: 2x (2026-12-03 reel-a-calm, 2026-12-04 reel-b-fomo) · Status: REPEATED
```
Status: `active` (seen once) · `REPEATED` (seen 2x: editor treats it as a hard fail) · `HARD RULE` (seen 3x: also copied into the agent's .claude/agents file and reported to North) · `retired` (North changed his mind; keep the line, strike it through).

## The loop (run by the editor in every shift, see .claude/skills/content-nightly)
1. **Collect**: every Office `feedback` doc without `distilled: true` (send_back AND approve, including ones the Office auto-fixed), plus edits North made himself in Notion pages the team created. Also the Office `lessons/L-O*` docs that the Office secretary wrote from North's chat (source "owner-chat"). These are North rules: copy them in as HARD RULE, keep the L-O id, and never downgrade them.
2. **Distill**: for each note (and any `images` attached to it: open them; a lesson can describe what the picture showed and keep the assetId as reference) decide (a) which agent's mistake it was, (b) the general rule behind it (not "change word X in reel A", but "spoken Thai, not written Thai"), (c) whether a lesson already covers it.
3. **Write**: existing lesson -> add the date/piece and bump Seen + Status. New -> add with the next L-number. A note that is pure taste for one piece ("ไม่ชอบ ขอไอเดียใหม่") still becomes a lesson about what to try instead, if a pattern is visible; otherwise log it under "Open questions" in the agent's file.
4. **Mark**: set `distilled: true` on the feedback doc. Mirror active lessons to the Office `lessons` collection so in-page agents use them too.
5. **Escalate**: a lesson reaching HARD RULE goes into the agent's definition and into the shift summary for North. If a piece the editor PASSED is sent back for an existing lesson, add a line to `editor.md` ("missed L-xxx") — the editor is learning too.
6. **Wins**: when North approves first time, note what worked in `all.md` under "Keep doing".

## Before any work
Every agent reads `all.md` and its own file first, and lists in its output the lesson IDs it checked. The editor's review checks every active lesson for that role and names any it finds broken.
