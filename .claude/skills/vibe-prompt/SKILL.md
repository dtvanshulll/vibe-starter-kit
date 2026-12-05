---
name: vibe-prompt
description: Turns a short or vague request such as 'make me an invoice app' into a clear brief by finding out what the person really wants, and waits for approval before any building.
disable-model-invocation: true
---

# Short message in, clear plan out

Read [superpowers-brainstorming.md](superpowers-brainstorming.md) and follow how it talks with the person: look first, move the work forward, ask only what changes the result, one question at a time, lay out two or three approaches, and build nothing before approval. It is from [Superpowers](https://github.com/obra/superpowers) by Jesse Vincent, version 7.0.2, copied unchanged under the [MIT license](superpowers-LICENSE.txt).

**Where this kit differs, the kit wins:**
- Nothing starts another skill or command by itself. Where the file says to invoke one, suggest the matching `/vibe-` command and wait
- Save in this project's `docs/` folder, not `docs/superpowers/`
- Use plain words
- Supporting files it mentions that aren't in this folder were not copied
- Starting helper agents costs extra; do it only if the person asks
- The written design is `docs/brief.md`, shaped like [brief-template.md](brief-template.md), with an **Approaches** part
- Skip its visual companion. To show looks or pieces, use `/vibe-design` and the [interface preview](../vibe-polish/assets/preview.html)
- For the builder check, reread the brief yourself as the builder, unless the person wants a helper agent ([prompt](builder-check-prompt.md))
- Don't add features they didn't ask for; offer them as "could add later"

**Gate:** the person approved `docs/brief.md`. Then suggest `/vibe-stack` and wait.

For a quick, clear request (a fix or one button), don't make a ceremony of it: say what you'll do and do it once they agree.

Other tools for this: [repos.md](repos.md).

## Showing pictures in the browser
[visual-companion.md](visual-companion.md) runs a small page on this computer so the person can compare layouts by clicking. Kit rules for it:
- Offer it only when seeing beats reading, and start it only after a yes. It needs Node.js
- Scripts are in `scripts/` in this folder; on Windows run the start script in the background
- Set `SUPERPOWERS_DISABLE_TELEMETRY=1` first. Without it the page loads the authors' logo from their website, which tells them your version
- Keep `.superpowers/` out of Git, and stop the server when done

## Always
- Use plain words and explain technical ones.
- Follow the project's `rules/` folder if it has one.
- Don't start helper agents unless the person asks. They cost extra.
- Don't offer a choice that the project's rules forbid, such as no login where the rules require one.
- Never claim something works or was tested unless you ran it and saw the result.
- Ask before installing, deleting, publishing, sharing or spending money.
- Never ask for passwords or secret keys in the chat.
- When finished, continue if a chain is running ([run rules](../../../rules/run.md)); otherwise suggest the next step and wait.
