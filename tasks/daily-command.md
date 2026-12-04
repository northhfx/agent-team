Run my trading content team for today (Thai time).

Shortcut: type /content-run in Claude Code (or "รันทีม"). It follows .claude/skills/content-run/SKILL.md:
manager -> researcher -> manager (brief) -> hook-writer -> script-writer -> designer (carousel/single) -> editor -> publisher (after I approve).
Each agent works in one folder per piece: pieces/<date>-<slug>/ (see team/handoff.md).
Review day: /content-week.

Show me only: the 3 hooks, the editor's verdict, and what I need to do next. Everything else goes to the piece folder.

## Reel / clip requests
For clips the owner shoots and edits himself. Deliver only: idea, hook, script (spoken lines + on-screen text), CTA, caption.
No covers, no shot lists, no mockups, no designer step unless asked.

## Editing department (video-editor)
- Runs on the owner's Mac (Claude desktop app or `claude` started in ~/Desktop/ii23-edit-kit), because CapCut and the ii23 Edit Kit live there. A cloud session cannot see CapCut.
- Trigger: the owner says "ตัดเบื้องต้นเสร็จแล้ว" (optionally naming the project), or sends the rough cut in chat. Then: video-editor finishes the edit with the ii23 Edit Kit style named in the script (~/Desktop/ii23-edit-kit) against the piece's 04-script.md, editor checks it, result goes to the Office as kind "ตัดต่อ", status "review".
- Never post, never overwrite the original project.

## Office dashboard (review board)
URL: https://claude.ai/artifact/U3C5dRE2Km7xP7GRWqQT5E
- Flow: specialists -> editor review -> piece written to the Office db (`pieces`, status "review") -> owner approves or sends back (writes to `feedback`).
- Send back in the Office: the page fixes the piece right away (Editor rewrites from the owner note via sample, status back to "รอคุณตรวจ", feedback handled=true, fixedBy "office-auto"). If it cannot, the piece stays "ตีกลับ" and the 8:00 shift fixes it. The 8:00 shift also re-checks auto-fixed pieces and saves them to tasks/.
- Collections: pieces {title, kind, pillar, slot, status: editor|review|sent_back|approved, order, editorNote, sections[{label,text}], updated}; team {order, th, name, now}; feedback {pieceId, verdict: approve|send_back, note, at, handled}.
