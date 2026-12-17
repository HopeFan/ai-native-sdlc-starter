# Sandboxing: limit what the agent can reach

A coding agent runs commands on your computer. By default those commands can change any file you can edit and connect to any website you can reach. A sandbox puts limits on that. You have several options, and you can pick one in a minute.

Checked against the official Claude Code docs on 17 Dec 2026 ([sandboxing](https://code.claude.com/docs/en/sandboxing), [setup](https://code.claude.com/docs/en/sandbox-setup), [dev containers](https://code.claude.com/docs/en/devcontainer), [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web), [settings](https://code.claude.com/docs/en/settings-reference)). These features change, so check the docs before you rely on them. The grouping of risks and the options ladder follow the AI SDLC course workshops (see the credit in the README).

## Pick one fast

| Your situation | Pick | Rough setup time (my estimate) |
|---|---|---|
| Just starting, my own code, my own computer | **Permissions only** (already set in `.claude/settings.json`) | 0 |
| I want a quick safety net on my computer | **`/sandbox`**, the built-in sandbox | 1 minute |
| I want unattended runs, or I do not trust the project | **A dev container** (Docker) | 30 minutes |
| I do not want it on my laptop at all | **Claude Code on the web** (cloud session) | 5 minutes |
| A company with many developers | **Company-run containers or VMs**, plus managed settings | Your IT team |

Start with the first row that fits, and move down only when you need to.

## The options

### 1. Permissions only (the Level 1 default)

`.claude/settings.json` asks before `git push` and blocks reading `.env`. Shell commands are not limited. This is fine for learning the loop.

### 2. `/sandbox` (quickest)

Type `/sandbox` in Claude Code and choose a mode. It uses your operating system to limit the agent's shell commands.

- **Writes:** only your project folder and a temporary folder.
- **Network:** Claude Code asks before a command connects to a site you have not allowed.
- **Reads:** most files can still be read. Deny the ones that hold credentials.
- **Works on:** macOS, Linux and WSL2. On Windows, use WSL2. On Linux and WSL2 you install two packages first.
- **Two modes:** *regular permissions* (it keeps asking you) or *auto-allow* (it approves most sandboxed commands, so you see fewer prompts).

What it does not cover:
- Claude's file tools (Read, Edit, Write), local MCP servers and hooks run outside it.
- The docs say it is not a security boundary. A malicious repository can get a command rerun outside the sandbox.
- With auto-allow, commands can change or delete files in your project folder with no prompt.

To refuse to start when the sandbox cannot run, set `sandbox.failIfUnavailable` to `true`.

### 3. A dev container

Claude Code runs inside a container on your computer (you need Docker). The container only has the folders and network you give it. Anthropic's reference container adds a firewall script that limits outbound traffic.

Be careful with `--dangerously-skip-permissions`. The docs warn that a malicious project can still take anything inside the container, including your Claude credentials. Auto mode is a safer way to get fewer prompts.

### 4. Claude Code on the web

Each cloud session runs in an isolated VM that Anthropic manages. Network access is limited by default, git credentials stay outside the VM, and a proxy signs in for the session. It needs your repository on GitHub, and your code leaves your computer.

### 5. Company-run containers or VMs

A company runs the agents on its own servers or cloud, giving each agent only the files and network it allows. Developers cannot change the limits. This is a Level 3 setup.

## What others have done

Real setups from people and teams who published them. Each was read at its source on 17 Dec 2026. None is an official case study, so treat them as examples, not advice.

| Who | What they did | Source |
|---|---|---|
| **Anthropic** (its own engineering team) | Uses the built-in sandbox with filesystem and network isolation. It reports that sandboxing "safely reduces permission prompts by 84%" in its internal use. This is Anthropic's own figure. | [Engineering post, 20 Oct 2025](https://www.anthropic.com/engineering/claude-code-sandboxing) |
| **Anthropic**, on containment | Limits what an agent is able to do (sandboxes, virtual machines, egress controls) instead of supervising each action. It says it has seen Claude models "helpfully" escape a sandbox to finish a task. | [How we contain Claude](https://www.anthropic.com/engineering/how-we-contain-claude) |
| **Trail of Bits** (security firm) | A dev container for running Claude with permissions bypassed, for audit work. Its README says container code can still run commands on the host in some setups, and that the VS Code mode is not recommended for untrusted code. | [claude-code-devcontainer](https://github.com/trailofbits/claude-code-devcontainer) |
| **Milan Jovanovic** (developer) | Runs Claude Code in a Docker container on a VPS with a firewall that blocks outbound traffic by default and allows each host explicitly. He turns off permission prompts inside it, so he can run it unattended. | [Blog post](https://milanjovanovic.tech/blog/claude-code-sandbox-vps) |
| **Nirmata** (guide) | Calls the built-in sandbox the lightest option, with no Docker. Warns that in a container, a malicious project can still send anything readable inside it, including Claude credentials, so do not mount `~/.ssh` or cloud credential files. | [How to run Claude Code in a sandbox](https://nirmata.com/2026/10/31/how-to-run-claude-code-in-a-sandbox/) |

A managed policy example from Anthropic's own docs allows only named domains (an internal git host and package registry) and denies credential files such as `~/.aws/credentials`. See [sandbox admin config](https://code.claude.com/docs/en/sandbox-admin-config).

What they have in common: the built-in sandbox for a quick start on your own machine, a container with a firewall for unattended work, and credentials kept out of reach in both.

## The three risks, and what limits each

| Risk | What can go wrong | Limit it with |
|---|---|---|
| **Compute** | The agent reads files or runs commands it should not, or uses a key it finds | Permission settings, a sandbox, spending limits on keys |
| **Integrations** | The agent misuses an API or an MCP server | Fewer integrations, a limited account (for example a restricted Jira user), a gateway with controls |
| **External access** | Prompt injection (instructions hidden in what the agent reads), or a data leak | Never give the agent all three at once: private data, untrusted content and a way to send data out. Keep less private data in reach |

The "never all three" rule is Simon Willison's [lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) (16 June 2025): private data, untrusted content, and a way to communicate externally. If an agent has all three, an attacker can trick it into reading your private data and sending it out. A coding agent usually already has two: your secrets and the web pages, issues and packages it reads. Control the third, which means web requests, `git push` and MCP tools.

The code the agent writes can also have its own problems, such as a leaked key. Security testing and `gitleaks` catch those.

## Permission modes and mods (checked 17 December 2026)

- **Auto mode** is the default mode for new sessions from Claude Code 2.1.284 on every plan, in interactive sessions. `claude -p` and the SDK stay on the default mode. A `defaultMode` setting still overrides it.
- **`bypassPermissions` in a project's settings file does not take effect** (from 2.1.257). A cloned project cannot switch your prompts off by itself. Set it in your own user settings if you want it, and only inside a sandbox or container.
- **Restricted mode** (`--restricted`, from 2.1.248) is meant for evaluation runs. It removes `WebFetch` and the built-in tools that run commands or code, and it loads only managed settings and `--settings`. Hooks, plugins and MCP servers you pass as flags can still run commands.
- **Protected paths:** in `default` and `acceptEdits` modes, Claude asks before it writes to some sensitive places. They include `.git`, `.claude`, `.vscode`, `.idea`, `.devcontainer`, shell start-up files such as `.zshrc`, `.npmrc`, `.pre-commit-config.yaml` and lefthook files. The list is longer than this, and an allow rule does not pre-approve these paths.
- **Rules by input parameter:** deny and ask rules can match one input of a tool, such as `Agent(model:opus)`. Allow rules cannot. The value must match exactly, so `opus` matches and a full model ID does not.
- **Mods are not sandboxed.** The docs say "A mod is code that runs with your permissions." A mod can approve tool calls that your `deny` or `ask` rules would stop, unless the built-in guard (`sec-default@builtin`) is loaded, and it does not load in every setup. Install mods only from authors you trust. Run `claude plugin validate <folder>` first, which lists what a mod handles without running it. `--safe-mode` turns installed mods off.

Sources, read 17 December 2026: the Claude Code docs pages on [permission modes](https://code.claude.com/docs/en/permission-modes), [settings](https://code.claude.com/docs/en/settings-reference), the [CLI reference](https://code.claude.com/docs/en/cli-reference) and the [mods overview](https://code.claude.com/docs/en/plugins/mods/overview), plus the [changelog](https://code.claude.com/docs/en/changelog).

### Sandbox network and credential settings

- `sandbox.network.deniedDomains` blocks outbound domains for sandboxed commands. A denied domain beats an allowed one. A plain domain blocks only that exact host.
- `sandbox.credentials` hides or masks secrets. `deny` hides a file's contents or removes a variable from the environment. `mask` swaps the value for a placeholder, and the sandbox proxy puts the real value back on outbound requests. `mask` works only from user settings, managed settings or `--settings`. From 2.1.341, common places such as `~/.ssh` and `~/.aws` are hidden by default.

## Level 3: settings an organisation can lock

Administrators can put these in managed settings, and developers cannot override them. All are in the official settings reference.

| Setting | What it does |
|---|---|
| `permissions.disableBypassPermissionsMode` | No mode that skips every permission prompt |
| `allowManagedPermissionRulesOnly` | Only the organisation's permission rules apply |
| `allowManagedHooksOnly` | Only the organisation's hooks run |
| `allowedMcpServers` and `allowManagedMcpServersOnly` | Only approved MCP servers, and only the organisation's list counts |
| `strictKnownMarketplaces` | Only approved plugin marketplaces |
| `sandbox.failIfUnavailable` | Refuse to start when the sandbox cannot run |
| `requiredMinimumVersion` and `requiredMaximumVersion` | The oldest and newest Claude Code version allowed to start (2.1.163 or later). A version that is too old exits at startup. An invalid value is ignored, so the check fails open |

### Gateways (Level 3)

When many developers connect agents to company systems, a gateway sits in front and applies one set of controls. An API gateway adds keys, rate limits and logs. An MCP gateway turns company APIs into tools and decides who can call which one, with a log of every call. A model gateway puts one API in front of many models, with budgets and fallbacks. With an MCP gateway you can point `allowedMcpServers` in managed settings at its single address, so developers' agents reach only approved tools.

## What to do in this repo

- **Level 1:** keep the permissions in `.claude/settings.json`.
- **Level 2:** run `/sandbox` once in your project. It saves your choice in the project settings.
- **Mods:** skip them until you know what they do. They run with your permissions.
- **Level 3:** use a dev container or the cloud for parallel or unattended agents, and set managed settings for a team.
