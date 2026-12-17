# How this relates to other AI lifecycles

This repo follows Anthropic's [AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook). It is one approach among several. Learn this one first, then apply the same ideas to whichever approach your team uses.

Part 2 of the series, [Understanding the AI-Native Software Development Lifecycle](https://pipeline2insights.substack.com/p/ai-native-software-development-lifecycle), compares five lifecycles: Anthropic, AWS, Google, OpenAI and Atlassian. It cites its sources, so go there for the detail. Read the original guides too, because they change.

## What the five have in common

From that comparison:

- **Agents write a first draft, and people review it.**
- **Rules live in files in the repository,** so anyone can see and review changes to them. The file names differ by company.
- **Agents review first, then people.** Anthropic says an agent may not approve code it wrote.
- **Failing tests come first,** in the guides from OpenAI and Anthropic.
- **What you learn in production feeds the next round of planning.** Each guide uses some form of loop.

Because of that, what you learn here carries over. Intent, spec, plan, review and "every mistake becomes a rule" show up in other lifecycles under other names.

## When another approach may suit you better

The post says its own pick is the easiest to start with. It suggests that several teams working across several code bases may suit AWS's approach, and that a team on Jira and Confluence may suit Atlassian's. It is not a ranking, so check each guide and choose.

## One piece of advice

Do not spend your time trying many approaches at once. Pick one, improve it over time, and build experience.
