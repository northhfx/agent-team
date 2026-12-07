# northh.fx AI content team

7 Claude Code subagents that run a content pipeline for northh.fx (trading psychology / simple system content for IG and Facebook).

## Structure
- `.claude/agents/` — the 7 employees: researcher, hook-writer, script-writer, designer, analyst, manager, publisher
- `brand/niche.md` — content foundation: why, positioning, 4 pillars, audience, voice, hard rules
- `brand/style.md` — locked visual style (photo-based carousels, Notes/macOS cards, palette, fonts)
- `tasks/calendar.md` — content calendar (owned by the manager)
- `tasks/briefs.md` — shared briefs and hooks
- `tasks/daily-command.md` — the prompt that runs the team for a day
- `tasks/review-day.md` — the weekly review prompt
- `dashboard/` — the Office: pixel office of the team, brief box (team runs idea > hook > script > editor live), review, publisher prep, posted tracking (published at https://claude.ai/artifact/U3C5dRE2Km7xP7GRWqQT5E)
- `.claude/agents/editor.md` — head of team, reviews everything before the owner sees it
- `.claude/agents/video-editor.md` — editing department: finishes the owner's CapCut rough cut with his CapCut skill (runs on his Mac)

## Use
Clone this repo, open it in Claude Code, then paste the prompt from `tasks/daily-command.md`.
The publisher prepares everything; a human always hits post.
