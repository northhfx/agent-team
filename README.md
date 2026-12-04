# northh.fx AI content team

9 Claude Code subagents that run the whole content pipeline for northh.fx (trading psychology / simple system content for IG and Facebook), from research to a ready-to-post pack. A human always hits post.

## The pipeline
```
researcher -> manager (brief) -> hook-writer -> script-writer -> designer | (reel: North shoots) video-editor
   ^                                                                      -> editor (gate) -> North approves -> publisher
   +---------------------------- analyst (48h / 7d results, tasks/learnings.md) <------------------------------+
```

## Run it
- `/content-run` : one piece end to end (next calendar slot, or give a topic / date / format). Skill: `.claude/skills/content-run/SKILL.md`
- `/content-week` : weekly review and next week's calendar. Skill: `.claude/skills/content-week/SKILL.md`
- Every night 03:00 Thai a scheduled run makes 3 pieces for the morning review; daytime runs move approvals into Notion. Skill: `.claude/skills/content-nightly/SKILL.md`, piece folders on branch `content-bank`
- Approved pieces go to Notion Content Tracker (reels as Ready to Record): `team/notion.md`
- Reel edits: say "ตัดเบื้องต้นเสร็จแล้ว" in a session on North's Mac (video-editor needs CapCut).

## Structure
- `.claude/agents/` : the 9 roles: manager, researcher, hook-writer, script-writer, designer, video-editor, editor (head of team), publisher, analyst
- `team/lessons/` : rules learned from North's feedback, per agent; read before every task, escalated when repeated (README inside)
- `brand/carousel.md` : how to write and design carousels (from North's refs in brand/refs/carousel/); every carousel is rendered to images with `tools/carousel/`
- `brand/retention.md` : open/closed loops, series and cross-links to keep people on the profile, CTA placement (early/mid/end + pinned comment); series register `tasks/series.md`
- `brand/funnel.md` : TOFU/MOFU/BOFU strategy, course-launch mode, lead-magnet + DM keyword mode (`tasks/lead-magnets.md`)
- `team/evidence.md` : research evidence pack (source screenshot, evidence card, links) for clips, Office and Notion
- `team/handoff.md` : how agents hand work to each other (piece folders, piece.json, gates, Office sync)
- `team/roster.json` : machine-readable roster (ids, Thai names, stage, reads/writes, handoffs) for the AI Office and other tools
- `pieces/<date>-<slug>/` : one folder per piece; `pieces/_template/` to start one
- `brand/niche.md` : content foundation (why, positioning, 4 pillars, audience, voice, hard rules)
- `brand/style.md` : locked visual style
- `brand/content-growth-os.md` : North's Notion Content Growth OS (tracker stages, 6 pillars, formats, 10 hooks / 7 structures / 5 CTAs) — the team works inside it
- `tasks/calendar.md` : content calendar (manager)
- `tasks/learnings.md` : what worked (analyst), read first by researcher and hook-writer
- `tasks/briefs.md`, `tasks/research-*.md`, `tasks/reel-*.md` : earlier work and shared research
- `dashboard/` : the Office review board (https://claude.ai/artifact/U3C5dRE2Km7xP7GRWqQT5E)
