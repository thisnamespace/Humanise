# humanise

An agent skill that gets coding agents to write plainly: READMEs, commit messages, pull request descriptions and site copy.

Prose written by an agent is easy to spot. It makes claims with nothing behind them, and it sets up a point by knocking down one nobody made. The skill names 11 families of these habits and says what to write in place of each.

It is one Markdown file, [`skills/humanise/SKILL.md`](skills/humanise/SKILL.md). There are no scripts.

## Install

```sh
npx skills add thisnamespace/humanise
```

Or copy `skills/humanise` into `.claude/skills/` or `.github/skills/` in your repository. It follows the Agent Skills standard, so the same folder works in Claude Code, in VS Code with GitHub Copilot, and in other agents that load skills.

## Use

The agent loads the skill before it drafts anything a person will read. You can also ask for it: "humanise this", or "does this read like AI".

| Writing | Applies |
|---|---|
| Site and marketing copy | Yes |
| Commit messages, in whatever format the repository enforces | Yes |
| Pull request descriptions, READMEs, docs | Yes |
| Code comments longer than a line | Yes |
| Button labels, nav items, form text | No |
| Code, tests, config | No |
| A one-line reply in conversation | No |

It asks for British English and no em dashes. Both are in one row of the table in `SKILL.md`, so change that row if your house style differs.

## What it reads, writes and sends

| | |
|---|---|
| Reads | Nothing. The agent reads the skill; the skill reads no files |
| Writes | Nothing |
| Runs | Nothing. There is no code in `skills/humanise` |
| Network | None |

`test/skill.test.mjs` checks that the skill folder holds `SKILL.md` and nothing else.

## In a team

Not every agent loads skills, and not everyone has this one installed. [`AGENTS.md`](AGENTS.md) in this repository is a short version of the main rules for those cases. Copy it into your own repository beside the skill.

I use the same `AGENTS.md` in [ScrollObserver](https://github.com/thisnamespace/ScrollObserver), [retro-ledger](https://github.com/thisnamespace/retro-ledger) and [retro-ledger-vscode](https://github.com/thisnamespace/retro-ledger-vscode), so commit messages and pull request descriptions there show what it produces.

## Where it came from

It owes its starting point to Wikipedia's ["Signs of AI writing"](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) page, which is worth reading in full.

## Development

```sh
npm test
```

Needs Node 18 or later. There are no dependencies.

## Licence

MIT
