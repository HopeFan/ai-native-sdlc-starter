# The brand skill (optional)

**Only use this if your project has something people look at or read.** A web page, an app screen, a chart, a report or an email all count. A back-end service, a script or a data pipeline may not need it. If you do not need it, delete `.claude/skills/brand/`.

## What it is

A short file that tells the agent how your product should look and sound. Without it, each screen the agent builds is a fresh guess, and they drift apart. With it, the agent loads the file when it does visual or written work and keeps things consistent.

Keep it to a few lines the agent can follow. A full brand guideline document for designers is more than it needs.

## How to define your own

You decide the style. This repo does not supply one.

1. **Find a starting point.** Any of these works:
   - A design you like, such as a page or screenshot.
   - A mockup. Ask the agent for three or four different ones, then choose.
   - Your company's style guide.
   - Your own rough notes.
2. **Ask the agent to write the skill from it.**

   ```
   Read <the file, mockup or my notes> and write .claude/skills/brand/SKILL.md from it.
   Keep it short. Include fonts, colours (with the text colour for each), light and dark mode
   surfaces if I use both, tone, and things to avoid. Give every colour a hex value.
   ```
3. **Check it.** Read it. Cut what you do not care about. If you use colours for text, ask the agent to check the contrast of each text and background pair.
4. **Commit it**, for example `Design: brand skill`.

## What goes in it

| Section | Why |
|---|---|
| Fonts | So text looks the same on every screen |
| Colours, with the text colour for each | So the agent does not pick unreadable pairs |
| Light and dark surfaces | If you support both |
| Tone | How the words sound: plain, formal, friendly |
| Avoid | Your own dislikes, so the agent stops repeating them |

Keep it short, because a skill is loaded into context every time it is used.

## Other kinds of output

The same idea works outside screens. A data project might have a style guide for charts. An agent project might have a "voice" skill for how the agent writes replies. A documentation project might have a writing style skill. The pattern is the same: write down what good looks like, once.
