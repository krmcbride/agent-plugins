# Upstream

This plugin is generated from upstream by `node scripts/vendor.mjs build pstack`. Do not edit it by hand.
The pristine upstream copy and every change below live in [`vendor/pstack/`](../../vendor/pstack).

- Source: https://github.com/cursor/plugins/tree/main/pstack
- Commit: [`dc596cc050ee187d0a3d67360e764e4c8238f543`](https://github.com/cursor/plugins/tree/dc596cc050ee187d0a3d67360e764e4c8238f543/pstack) (2026-12-03)
- Upstream version: 0.15.51
- License: kept unchanged in [`LICENSE`](LICENSE).

## Dropped from upstream

- `.cursor-plugin`: Cursor's manifest. Claude Code reads the generated `.claude-plugin/plugin.json`.
- `plugin.json`: agent-plugins.org manifest, which Claude Code ignores. Its metadata moves to `.claude-plugin/plugin.json`.
- `automations`: Benny runs on Cursor Automations, which Claude Code lacks. Links to it point at upstream.
- `docs/harness`: Upstream's Claude Code adapter, which agents read at runtime to map Cursor names. This build translates them ahead of time, and the adapter's mappings differ from it.
- `skills/make-bot-ui`: Builds pages that wake a Grok Bot through a Cursor Automations webhook, which Claude Code lacks.

## Find-and-replace rules

Applied in order to `skills/**` and `agents/**` unless a rule names other files.

| Rule | Replacements | Why |
| --- | --- | --- |
| `model-families` | 1 in 1 file | Cursor groups slugs by vendor prefix. Claude Code models group by alias. |
| `agent-model` | 1 in 1 file | A subagent's frontmatter takes `model` and `effort` as separate fields, and a Cursor slug in `model` would reach the API. |
| `model-gemini` | 14 in 3 files | Gemini is not available in Claude Code. Sonnet takes its seat, so a three-model panel keeps three models. |
| `model-claude` | 33 in 10 files | `claude-opus-5-5-xhigh-fast` becomes `opus-xhigh`: the Agent tool's `model` alias, then its `effort`. Claude Code has no per-subagent fast mode, so `-fast` goes. |
| `model-notation` | 5 in 5 files | Skills that read model roles say how a `<model>-<effort>` value maps onto the Agent tool, so each skill works when run on its own. |
| `models-rule-path` | 8 in 5 files | Claude Code loads every `~/.claude/rules/*.md` file into each session, so the model rule lives there. It never reads `.mdc` files. |
| `task-tool` | 11 in 7 files | Cursor's `Task` tool is Claude Code's `Agent` tool. |
| `ask-question` | 5 in 3 files | Cursor's `AskQuestion` is Claude Code's `AskUserQuestion`. |
| `readonly-true` | 1 in 1 file | The Agent tool has no `readonly` parameter, so read-only subagents are told not to edit. |
| `readonly-false` | 2 in 2 files | The Agent tool has no `readonly` parameter, and every Claude Code subagent keeps the session's MCP servers, so Cursor's MCP warnings go. |
| `readonly-judge` | 1 in 1 file | The Agent tool has no `readonly` parameter, so the arena judge is told not to edit. |
| `other-vendor` | 6 in 5 files | Every Claude Code model comes from one vendor, so a second opinion or a judge runs on another model. |
| `general-purpose` | 6 in 6 files | Cursor's `generalPurpose` subagent is Claude Code's built-in `general-purpose`. |
| `plugin-agents` | 3 in 3 files | Claude Code scopes plugin agents by plugin name. |
| `agent-background` | 1 in 1 file | Claude Code's subagent frontmatter field is `background`. |
| `loop-command` | 2 in 2 files | Claude Code bundles its own `/loop` command. |
| `cloud-agent-workers` | 2 in 2 files | Claude Code has no Cursor cloud agents. A subagent in its own worktree is the nearest equivalent. |
| `claude-dirs` | 16 in 6 files | Skills, rules, plugins, and plugin manifests live under `.claude` in Claude Code. |
| `claude-worktrees` | 1 in 1 file | Claude Code puts the worktrees it creates in `<repo>/.claude/worktrees/<name>`. |
| `transcripts-dir` | 4 in 4 files | Cursor's system prompt names the workspace's `agent-transcripts/` directory. Claude Code's does not, so the skills spell out where Claude Code keeps transcripts. |
| `transcripts-paths` | 4 in 4 files | Claude Code keeps transcripts in `~/.claude/projects/<project>/`, with no `agent-transcripts/` folder. |
| `transcripts-layout` | 1 in 1 file | A Claude Code transcript is `<session>.jsonl`, with subagents in `<session>/subagents/`, and its folder name turns every character other than a letter or digit into `-`. |

## Patches

### [`0001-poteto-mode-claude-code.patch`](../../vendor/pstack/patches/0001-poteto-mode-claude-code.patch)

**Add a Claude Code paragraph to poteto-mode's Subagents section** (claudify)

Covers what a word-for-word rule cannot: how to run another pstack skill
when the Skill tool refuses it, what replaces the Agent fields Claude
Code lacks, how deep subagents nest, and what to do when a step needs
a Cursor-only feature. Claude Code has no fast slugs and no Gemini seat,
so those two sentences go. poteto-mode is the hub every playbook runs
under, so this one paragraph reaches all of them.

### [`0002-setup-pstack-claude-code.patch`](../../vendor/pstack/patches/0002-setup-pstack-claude-code.patch)

**Make setup-pstack detect models and write its rule for Claude Code** (claudify)

Claude Code has no models API, so setup-pstack reads the Agent tool's
`model` and `effort` values and treats each pair as a slug. Claude Code
loads every `~/.claude/rules/*.md` file into each session and needs no
frontmatter, so the Cursor `alwaysApply` header goes. Fast slugs do not
exist here, so the budget ladder only moves the last token. Sonnet holds
the Gemini panel seat, so the seat's old default and its own budget
target are written for Sonnet, and no other Gemini model was ever a
default here. Older rules from this build hold Sonnet where upstream held
Grok and never had a `# defaults: 2` form, so the migration step looks
for `sonnet-*` and drops the Gemini pool case. The judge pool is checked
by model, since every model here is one vendor. The rule's comments say
how a value maps onto the Agent tool, since every session loads them.

### [`0003-swarm-worktrees.patch`](../../vendor/pstack/patches/0003-swarm-worktrees.patch)

**Run swarm workers in worktrees instead of Cursor cloud agents** (claudify)

Cursor gives each swarm worker its own cloud machine through
`environment: "cloud"` and `cloud_base_branch`. Claude Code's Agent
tool has neither, and its nearest equivalent is `isolation: "worktree"`,
which gives each worker its own checkout. A worker names its starting
branch in its brief.

### [`0004-worktree-audit-claude-transcripts.patch`](../../vendor/pstack/patches/0004-worktree-audit-claude-transcripts.patch)

**Point worktree-audit.sh at Claude Code's transcript folders** (claudify)

Cursor keeps one agent-transcripts folder per workspace. Claude Code
keeps one folder per working directory under ~/.claude/projects, named
with every non-alphanumeric character turned into `-`, so a chat in a
worktree lands in that worktree's own folder. The script now searches
the main worktree's folder and every folder whose name extends it.

### [`0005-poteto-help-claude-code.patch`](../../vendor/pstack/patches/0005-poteto-help-claude-code.patch)

**Answer poteto-help questions for this Claude Code build** (claudify)

poteto-help tells users how to install, start, and keep pstack on. Those
answers are Cursor UI, Cursor's own marketplace, and a runtime adapter
this build does not need. It now gives this marketplace's install
commands, the `/pstack:` prefix, links to this repository and to Claude
Code's docs, and names Claude Code's built-ins in place of Cursor's.
Its row for `/make-bot-ui` goes with that dropped skill. The README and guide
still describe Cursor, so poteto-help no longer defers to them on
installing, starting, or running pstack.

## Cursor terms left on purpose

| Terms | Files | Why |
| --- | --- | --- |
| `readonly`, `environment`, `cloud-agent`, `cursor-modes`, `cursor-team-kit`, `cursor` | `skills/poteto-mode/SKILL.md`, `skills/poteto-help/SKILL.md` | The Claude Code passages added by patches name the Cursor feature they replace, and the rest point at features the poteto-mode passage tells agents to skip. |
| `bugbot` | `skills/poteto-mode/**` | Bugbot posts ordinary GitHub review threads, which the playbooks and the PR watcher triage through `gh`. Without Bugbot on a repo, these steps find nothing. |
| `cursor-team-kit` | `skills/poteto-mode/playbooks/*.md` | `deslop`, `control-ui`, and `control-cli` have no Claude Code equivalent yet. poteto-mode says to skip such a step with a note. A personal patch can point these at my own skills. |
| `cursor` | `skills/automate-me/SKILL.md`, `skills/poteto-mode/playbooks/authoring-a-skill.md` | These name Cursor's built-in `create-skill`. Claude Code has none, and poteto-mode says to write the skill by hand in the Agent Skills format. |
| `cursor` | `skills/poteto-mode/playbooks/worktree-cleanup.md` | Lists Cursor's macOS cache folder among disk space to reclaim. A missing folder costs nothing. |
