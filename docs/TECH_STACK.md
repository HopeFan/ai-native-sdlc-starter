<!--
This file is a decision, and you make it. It works for any kind of project: a web app, a script, a
data pipeline, a command line tool, a back-end service or an agent.

Step 6 of START-HERE.md already asks the agent for this. Ask the agent: "Read the intent for this change (docs/changes/<name>/intent.md) and guide/presets/tech-stack-menu.md. Propose answers for the
headings in docs/TECH_STACK.md and say why for each. I will decide." Then edit it yourself.

A filled-in web app example is in guide/presets/example-web-app-stack.md.
Replace everything in <angle brackets>. Delete any heading that does not apply.
-->

# Tech stack

## What this project is made of

- **Language and runtime:** <for example Python 3.12, Node 22, Go, SQL>
- **Main tools or frameworks:** <the few that matter. Prefer well-supported ones to custom code>
- **Where the code lives:** <folders, for example `src/`, `pipelines/`, `agent/`>
- **Data or storage, if any:** <database, files, warehouse>
- **Hosting or where it runs, if any:** <your laptop, a server, a cloud service, a schedule>
- **Sign-in or secrets, if any:** <how secrets are kept. They live in `.env`, never in git>

## How to run it

<The exact commands. For example `python main.py`, `npm run dev`, `dbt run`.>

## How to test it

<The one command that runs every test, and what a pass looks like. The agent runs it to check its own work.>

## Quality tools

<Formatter, linter, type checker, secret scanner. Pick tools that suit your language. `guide/presets/checks-catalog.md` lists examples.>

## Rules for this stack

<Short rules the agent must follow, for example "never call a real service in a test" or "every migration is reversible".>
