# Research evidence pack (images + links North can use in the clip)

Whenever a piece cites research, the team delivers an evidence pack. No pack = the editor sends the piece back.

## What goes in the pack (pieces/<id>/assets/evidence/)
1. **Source screenshot** `evidence-01-source.png`: the paper's title + authors + abstract (or the key table/figure), captured from the primary source page.
   - Try, in order: Playwright in the cloud session (1080 wide, deviceScaleFactor 2, crop to title/abstract or the figure); the built-in browser on North's Mac (`Claude_Browser` tools) when the cloud can't reach the site; if neither can open it, skip the screenshot and say so.
2. **Evidence card** `evidence-02-card.png` (always, designer; template in tools/evidence-card.html, also export a transparent version for overlay): a clean 1080x1920 (reel) or 1080x1440 (carousel) card in brand/style.md: the finding in North's spoken Thai, the one number, study name, authors, year, sample size, and a small source line. Built from the researcher's verified facts only. This is the image the video-editor drops into the clip.
3. **Optional figure** `evidence-03-figure.png`: the paper's own chart, cropped, only if it is readable on a phone.
4. `evidence.md`: for each image: caption (Thai), what it proves, study, authors, year, sample size, strength (strong / ok / weak, L-402), primary link, DOI, and where it was captured from.

Rules: never fake a screenshot or retype a chart as if it were the original; the card is clearly our own design. Never show a number that is not in the source. If the evidence is weak, the card says so plainly or is not made, and the researcher recommends cutting the claim.

## Where it shows up
- **Office**: upload each image as an artifact asset and set `piece.evidence` = [{assetId, caption, source, url, kind: "screenshot"|"card"|"figure"}]; also add a section "หลักฐานงานวิจัย" with captions and links.
- **Notion**: attach the images to the piece's tracker page (file upload) under a "หลักฐานงานวิจัย" heading, with the links; put the primary link in Reference.
- **North's Mac**: when the device is reachable, copy the images to `~/Desktop/ii23-edit-kit/output/evidence/<piece-id>/` so they are ready in CapCut, and tell the video-editor in 05-edit.md where they are.
- Repo: committed in the piece folder.
