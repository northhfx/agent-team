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
- Reel edits: say "ตัดเบื้องต้นเสร็จแล้ว" in a session on North's Mac (video-editor needs CapCut).

## Structure
- `.claude/agents/` : the 9 roles: manager, researcher, hook-writer, script-writer, designer, video-editor, editor (head of team), publisher, analyst
- `team/handoff.md` : how agents hand work to each other (piece folders, piece.json, gates, Office sync)
- `team/roster.json` : machine-readable roster (ids, Thai names, stage, reads/writes, handoffs) for the AI Office and other tools
- `pieces/<date>-<slug>/` : one folder per piece; `pieces/_template/` to start one
- `brand/niche.md` : content foundation (why, positioning, 4 pillars, audience, voice, hard rules)
- `brand/style.md` : locked visual style
- `tasks/calendar.md` : content calendar (manager)
- `tasks/learnings.md` : what worked (analyst), read first by researcher and hook-writer
- `tasks/briefs.md`, `tasks/research-*.md`, `tasks/reel-*.md` : earlier work and shared research
- `dashboard/` : the Office review board (https://claude.ai/artifact/U3C5dRE2Km7xP7GRWqQT5E)
