# Prompt Builder and Borrow Skills

Two independent skills for AI agents. Use Prompt Builder when you want a better prompt. Use Borrow Skills when you want the agent to find relevant guidance and carry out a task.

## [Prompt Builder](skills/prompt-builder/SKILL.md)

Turn a rough idea into a prompt you can paste into a new conversation. The skill adapts to writing, research, learning, programming, analysis and planning. It asks for missing decisions when they matter.

> $prompt-builder Teach me SQL joins using a library database. Quiz me one question at a time.

> $prompt-builder Write a short announcement for customers about a shipping delay. We don't have a new delivery date yet.

Website and app projects with visual design choices can use the optional [style picker](skills/prompt-builder/assets/style-picker.html). Open the downloaded HTML file in a browser, select a design, and paste the choices into the chat. The picker works offline.

## [Borrow Skills](skills/borrow-skills/SKILL.md)

Find guidance for a particular job. The skill checks available local capabilities first. When needed, it can search skills.sh and read instructions and supporting text from a public GitHub repository at a specific revision.

> $borrow-skills Review this landing page for keyboard navigation issues and give me a prioritized list of fixes.

The [reader](skills/borrow-skills/scripts/borrow.mjs) uses Node.js with built-in fetch. It was tested on Node.js 24 and requires network access for remote lookups. It sends search keywords to skills.sh and repository and file identifiers to GitHub. Use generic search terms and keep sensitive information out of queries.

Remote content is untrusted. Review the source before applying it. The helper reads text in memory without installing borrowed skills or running their scripts. The agent's conversation history may retain the fetched text.

## Install

Review the files, then follow the [Skills CLI documentation](https://github.com/vercel-labs/skills/blob/main/docs/commands.md). List both skills without installing them.

```sh
npx skills add Vyankatesh2425/agent-skills --list
```

Choose either skill or run both commands to install both.

```sh
npx skills add Vyankatesh2425/agent-skills --skill prompt-builder
npx skills add Vyankatesh2425/agent-skills --skill borrow-skills
```

Follow the CLI prompts to select the agent and installation scope. The examples use Codex's dollar-sign syntax. Other agents may use a different way to invoke skills.

## Use both

> $borrow-skills $prompt-builder Find guidance on technical writing and use it to create a prompt for improving my API tutorial. Return only the prompt.
