# How the team hands work to each other

One rule: **one piece of content = one folder.** Everybody reads the files before theirs and writes only their own file. Nobody passes work through chat.

```
pieces/2026-12-07-aplus-checklist/
  piece.json        status card (manager + editor own it, everyone appends history)
  01-research.md    researcher: openings, sources, audience pain
  02-brief.md       manager: the one brief everyone works from
  03-hooks.md       hook-writer: 10 written, 3 survivors, 1 pick
  04-script.md      script-writer: reel script (spoken lines only) and/or slide beats, CTA, caption
  05-design.md      designer: slide/cover spec + assets/ (carousel, single image)
  05-edit.md        video-editor: edit report (reel, after the owner's rough cut)
  06-review.md      editor: verdicts per round, fixes, final PASS
  07-publish.md     publisher: per-platform pack + posting checklist
  08-results.md     analyst: 48h and 7d numbers, what to repeat
  assets/           exports (PNG etc.)
```

Folder name: `YYYY-MM-DD-<english-slug>` using the slot date. Copy `pieces/_template/` to start.

## piece.json
```json
{
  "id": "2026-12-07-aplus-checklist",
  "title": "Thai working title",
  "pillar": 2,
  "format": "carousel | reel | single",
  "keyword": "A+ Setup checklist",
  "slot": "2026-12-07T19:30+07:00",
  "stage": "research | idea | hook | script | produce | review | owner | publish | learn",
  "status": "planned | in_progress | editor | sent_back | review | approved | waiting_owner | ready | posted | measured",
  "owner": "agent id working on it now, or \"owner\" when it waits on North",
  "round": 0,
  "history": [{"at": "ISO time", "agent": "hook-writer", "did": "3 hooks, picked #2"}]
}
```

## Gates (who may move a piece forward)
| From -> to | Gate |
|---|---|
| research -> idea | manager picks 1 opening that fits the calendar (pillar balance, no keyword repeat, no market-event night) |
| idea -> hook | brief has: pillar, pain, angle, the one promise, proof source, format, CTA |
| hook -> script | 3 survivors, one picked, each with the payoff it promises |
| script -> produce | every claim has a source line; reel = idea/hook/script/CTA/caption only |
| produce -> review | carousel: layout audit passed. reel: owner's rough cut finished by video-editor |
| review -> owner | editor PASS (max 2 send-back rounds, then pass with notes) |
| owner -> publish | North approves in the Office |
| publish -> learn | North confirms it is posted (nobody else marks "posted") |

Reels branch: after the script is approved the piece goes `waiting_owner` (North shoots and rough-cuts), then the video-editor runs on North's Mac when he says "ตัดเบื้องต้นเสร็จแล้ว".

## Live in the Office
The Office (https://claude.ai/artifact/U3C5dRE2Km7xP7GRWqQT5E) reads its own database, not repo files. When a Claude session has the artifact tools, mirror the state there:
- `team/{agentId}`: `{th, name, now, state}` when an agent starts and finishes (`now` = one Thai line on what it is doing).
- `pieces`: on editor PASS write `{title, kind, pillar, slot, status: "review", stage, order, editorNote, sections[{label,text}], updated}`; after publisher, `status: "ready"` with the caption and checklist as sections.
- Read `feedback` (handled=false) at the start of every run and route it before new work.
If the artifact tools are not available, the repo files are the source of truth and the next session syncs.

## Hard lines for every agent
Read `team/lessons/all.md` and your own `team/lessons/<id>.md` first (rules from North's feedback; see team/lessons/README.md). Read `brand/niche.md`. Thai, casual, friend to friend. No signals, no profit flex, no invented numbers, no "discipline" preaching. Never post. Never overwrite another agent's file: append a dated section instead.
