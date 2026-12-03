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

## Office dashboard (review board)
URL: https://claude.ai/artifact/U3C5dRE2Km7xP7GRWqQT5E
- Flow: specialists -> editor review -> piece written to the Office db (`pieces`, status "review") -> owner approves or sends back (writes to `feedback`).
- Send back in the Office: the page fixes the piece right away (Editor rewrites from the owner note via sample, status back to "รอคุณตรวจ", feedback handled=true, fixedBy "office-auto"). If it cannot, the piece stays "ตีกลับ" and the 8:00 shift fixes it. The 8:00 shift also re-checks auto-fixed pieces and saves them to tasks/.
- Collections: pieces {title, kind, pillar, slot, status: editor|review|sent_back|approved, order, editorNote, sections[{label,text}], updated}; team {order, th, name, now}; feedback {pieceId, verdict: approve|send_back, note, at, handled}.
